import { useWindowDimensions } from "react-native";
import Animated, {
  measure, type SharedValue, useAnimatedReaction, useAnimatedRef, useAnimatedStyle,
  useReducedMotion, useSharedValue, withTiming,
} from "react-native-reanimated";

export function usePostcard(scrollY: SharedValue<number>) {
  // Settle the photograph once, on first entering the viewport. Never zoom the text.
  const card = useAnimatedRef<Animated.View>();
  const { height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const laidOut = useSharedValue(false);
  const seen = useSharedValue(false);
  const scale = useSharedValue(1.07);
  useAnimatedReaction(
    () => !reduced && laidOut.value && !seen.value ? scrollY.value : null,
    offset => {
      if (offset === null) return;
      const frame = measure(card);
      if (frame && frame.pageY < height - 40 && frame.pageY + frame.height > 0) {
        seen.value = true;
        scale.value = withTiming(1, { duration: 2400 });
      }
    }
  );
  const photoStyle = useAnimatedStyle(() => ({ transform: [{ scale: reduced ? 1 : scale.value }] }));

  return { card, photoStyle, onLayout: () => { laidOut.value = true; } };
}
