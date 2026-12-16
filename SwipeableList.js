import { useEffect, useState } from "react";
import {
  Animated,
  Button,
  Modal,
  StyleSheet,
  Text,
  View,
} from "react-native";
import SwipeableItem from "./SwipeableItem";

export default function SwipeableList({ items, getKey, getText }) {
  const [selectedText, setSelectedText] = useState(null);
  const closeModal = () => setSelectedText(null);

  // Chapter 25 - Fade-in animation
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const fadeIn = Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    });

    fadeIn.start();

    return () => fadeIn.stop();
  }, [opacity]);

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        style={[styles.container, { opacity }]}
      >
        {items.map((item) => (
          <SwipeableItem
            key={getKey(item)}
            text={getText(item)}
            onSwipe={() => setSelectedText(getText(item))}
          />
        ))}
      </Animated.ScrollView>

      <Modal
        visible={selectedText !== null}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={styles.backdrop}>
          <View style={styles.dialog}>
            <Text style={styles.text}>{selectedText}</Text>
            <Button title="Close" onPress={closeModal} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  dialog: {
    width: "100%",
    maxWidth: 360,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
  text: {
    marginBottom: 16,
    fontSize: 18,
    color: "#111",
  },
});