import { useEffect, useState } from "react";
import { ActivityIndicator, Text } from "react-native";
import SwipeableList from "./SwipeableList";

export default function Starships({ query = "" }) {
  const [starships, setStarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStarships() {
      try {
        const response = await fetch("https://www.swapi.tech/api/starships");

        if (!response.ok) {
          throw new Error(`SWAPI returned status ${response.status}`);
        }

        const data = await response.json();
        setStarships(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadStarships();
  }, []);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>Could not load starships. {error}</Text>;

  const matches = starships.filter(item => item.name.toLowerCase().includes(query));
  if (!matches.length) return <Text style={{ padding: 16 }}>No matching starships.</Text>;

  return (
    <SwipeableList
      items={matches}
      getKey={(item) => item.url}
      getText={(item) => item.name}
    />
  );
}
