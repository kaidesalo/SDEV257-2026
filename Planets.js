import { useEffect, useState } from "react";
import { ActivityIndicator, Text } from "react-native";
import SwipeableList from "./SwipeableList";

export default function Planets({ query = "" }) {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlanets() {
      try {
        const response = await fetch("https://swapi.dev/api/planets/");

        if (!response.ok) {
          throw new Error(`SWAPI returned status ${response.status}`);
        }

        const data = await response.json();
        setPlanets(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadPlanets();
  }, []);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>Could not load planets. {error}</Text>;

  const matches = planets.filter(item => item.name.toLowerCase().includes(query));
  if (!matches.length) return <Text style={{ padding: 16 }}>No matching planets.</Text>;

  return (
    <SwipeableList
      items={matches}
      getKey={(item) => item.url}
      getText={(item) => item.name}
    />
  );
}
