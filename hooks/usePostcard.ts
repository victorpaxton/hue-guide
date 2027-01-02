import { useWindowDimensions } from "react-native";
import Animated, {
  measure,
  type SharedValue,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export function usePostcard(scrollY: SharedValue<number>, landscape = false) {
  // Settle the photograph once, on first entering the viewport. Never zoom the text.
  const card = useAnimatedRef<Animated.View>();
  const { height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const laidOut = useSharedValue(false);
  const seen = useSharedValue(false);
  const scale = useSharedValue(1.07);
  const pan = useSharedValue(0);
  useAnimatedReaction(
    () => (!reduced && laidOut.value && (landscape || !seen.value) ? scrollY.value : null),
    (offset) => {
      if (offset === null) return;
      const frame = measure(card);
      if (frame && frame.pageY < height - 40 && frame.pageY + frame.height > 0) {
        if (!seen.value) {
          seen.value = true;
          scale.value = withTiming(1, { duration: 2400 });
        }
        // Move only the scenery underneath the fixed title and wave illustration.
        if (landscape) {
          const across = (height - frame.pageY) / (height + frame.height);
          pan.value = (across - 0.5) * 0.1 * frame.width;
        }
      }
    },
  );
  const photoStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: reduced ? 0 : pan.value },
      { scale: reduced ? 1 : scale.value + (landscape ? 0.11 : 0) },
    ],
  }));

  return {
    card,
    photoStyle,
    onLayout: () => {
      laidOut.value = true;
    },
  };
}
