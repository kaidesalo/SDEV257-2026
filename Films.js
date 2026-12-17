import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

// Navigation between Films and Film Details
export default function Films({ query = "" }) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="FilmList"
        options={{ headerShown: false }}
      >
        {(props) => <FilmList {...props} query={query} />}
      </Stack.Screen>

      <Stack.Screen
        name="FilmDetails"
        component={FilmDetails}
        options={{
          title: "Film Details",
          headerBackTitle: "Films",
        }}
      />
    </Stack.Navigator>
  );
}

// Film List Screen
function FilmList({ navigation, query }) {
  const [films, setFilms] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadFilms() {
      try {
        const response = await fetch(
          "https://www.swapi.tech/api/films/"
        );

        if (!response.ok) {
          throw new Error("Unable to retrieve films");
        }

        const data = await response.json();

        if (!Array.isArray(data.result)) {
          throw new Error("Invalid film data");
        }

        if (active) {
          setFilms(data.result);
        }
      } catch {
        if (active) {
          setError(true);
        }
      }
    }

    loadFilms();

    return () => {
      active = false;
    };
  }, [attempt]);

  if (error) {
    return (
      <View style={styles.page}>
        <Text style={styles.body}>
          Unable to load films. Please try again.
        </Text>

        <Button
          title="Retry"
          onPress={() => {
            setError(false);
            setAttempt((n) => n + 1);
          }}
        />
      </View>
    );
  }

  if (!films) {
    return (
      <ActivityIndicator
        size="large"
        accessibilityLabel="Loading films"
      />
    );
  }

  const matches = films.filter(item =>
    item.properties.title.toLowerCase().includes(query)
  );

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.body}>
        {matches.length
          ? "Swipe left or tap a film for details."
          : "No films found."}
      </Text>

      {matches.map((item) => (
        <FilmRow
          key={item.uid}
          film={item.properties}
          navigation={navigation}
        />
      ))}
    </ScrollView>
  );
}

// Swipeable Film Item
function FilmRow({ film, navigation }) {
  function openDetails() {
    navigation.navigate("FilmDetails", { film });
  }

  // Detect left swipe
  const swipe = PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, { dx, dy }) =>
      dx < -12 && Math.abs(dx) > 1.5 * Math.abs(dy),

    onPanResponderRelease: (_, { dx, dy }) => {
      if (dx <= -60 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
        openDetails();
      }
    },
  });

  return (
    <View {...swipe.panHandlers}>
      <Pressable
        accessibilityRole="button"
        onPress={openDetails}
        style={({ pressed }) => [
          styles.card,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.gold}>
          EPISODE {film.episode_id}
        </Text>

        <Text style={styles.title}>
          {film.title}
        </Text>
      </Pressable>
    </View>
  );
}

// Film Details Screen
function FilmDetails({ route }) {
  const { film } = route.params;

  const facts = [
    ["Release Date", film.release_date],
    ["Director", film.director],
    ["Producers", film.producer],
    ["Characters", film.characters?.length],
    ["Planets", film.planets?.length],
    ["Starships", film.starships?.length],
    ["Vehicles", film.vehicles?.length],
    ["Species", film.species?.length],
  ];

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.card}>
        <Text style={styles.gold}>
          EPISODE {film.episode_id}
        </Text>

        <Text
          accessibilityRole="header"
          style={styles.title}
        >
          {film.title}
        </Text>
      </View>

      {/* Display film information */}
      {facts.map(([label, value]) => (
        <View key={label} style={styles.fact}>
          <Text style={styles.label}>
            {label}
          </Text>

          <Text style={styles.body}>
            {value ?? "Unknown"}
          </Text>
        </View>
      ))}

      {/* Display opening crawl */}
      <Text
        accessibilityRole="header"
        style={styles.label}
      >
        Opening Crawl
      </Text>

      <Text style={styles.body}>
        {film.opening_crawl?.trim() || "Unavailable"}
      </Text>
    </ScrollView>
  );
}

// Application Styles
const styles = StyleSheet.create({
  page: {
    padding: 16,
    paddingBottom: 40,
    backgroundColor: "#f5f7fa",
    flexGrow: 1,
  },

  card: {
    backgroundColor: "#101c32",
    padding: 18,
    borderRadius: 12,
    marginVertical: 6,
  },

  pressed: {
    backgroundColor: "#304564",
  },

  gold: {
    color: "#ffe169",
    fontWeight: "700",
    letterSpacing: 1.5,
  },

  title: {
    color: "#ffffff",
    fontSize: 21,
    fontWeight: "700",
    marginTop: 5,
  },

  fact: {
    borderBottomWidth: 1,
    borderColor: "#ccd4df",
    paddingBottom: 8,
  },

  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#243957",
    marginTop: 12,
  },

  body: {
    color: "#182338",
    fontSize: 16,
    lineHeight: 24,
    marginVertical: 4,
  },
});
