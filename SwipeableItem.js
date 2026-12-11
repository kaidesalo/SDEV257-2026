import { useRef } from "react";
import { PanResponder, Text, View, StyleSheet } from "react-native";

export default function SwipeableItem({ text, onSwipe }) {
  const onSwipeRef = useRef(onSwipe);
  onSwipeRef.current = onSwipe;

  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 15 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy) * 2,
      onPanResponderRelease: (_, gesture) => {
        if (Math.abs(gesture.dx) >= 60) onSwipeRef.current();
      },
    })
  ).current;

  return (
    <View
      {...responder.panHandlers}
      style={styles.row}
      accessible
      accessibilityLabel={text}
      accessibilityHint="Swipe left or right to show this item"
      accessibilityActions={[{ name: "activate", label: "Show item" }]}
      onAccessibilityAction={() => onSwipeRef.current()}
    >
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    backgroundColor: "#fff",
  },
  text: { fontSize: 18, color: "#111" },
});
