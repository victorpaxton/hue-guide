import type { ReactNode } from "react";
import { Pressable, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { motion } from "@/constants/theme";

interface PressableScaleProps {
  children: ReactNode;
  onPress?: () => void;
  /** Applied to the animated surface, not the hit target. */
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  /**
   * How far it sinks. A large card wants less travel than a small button —
   * the same scale factor moves far more pixels on a 300pt card than a 44pt
   * pill, and reads as a wobble rather than a press.
   */
  scaleTo?: number;
  hitSlop?: number;
  accessibilityRole?: "button" | "link" | "none";
  /** Required in practice for an icon-only control, which announces nothing. */
  accessibilityLabel?: string;
}

/**
 * A surface that sinks under the finger.
 *
 * `TouchableOpacity` fades, which reads as a thing switching off. A spring on
 * scale reads as a thing being pushed, and it is most of the difference between
 * an app that feels responsive and one that merely responds.
 *
 * The scale sits on an inner `Animated.View` rather than on the `Pressable`
 * itself: `Pressable`'s own `style` accepts a function, and animating through
 * that fights Reanimated for ownership of the prop.
 */
export function PressableScale({
  children,
  onPress,
  style,
  disabled = false,
  scaleTo = 0.97,
  hitSlop,
  accessibilityRole = "button",
  accessibilityLabel,
}: PressableScaleProps) {
  const scale = useSharedValue(1);

  // `.get()`/`.set()` rather than `.value`, which React Compiler's immutability
  // rule rejects: assigning to a field of a hook result looks like mutating
  // state it is allowed to assume frozen. Reanimated added these accessors for
  // exactly this, and they are the same shared value underneath.
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={hitSlop}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      onPressIn={() => {
        if (disabled) return;
        scale.set(withSpring(scaleTo, motion.spring.press));
      }}
      onPressOut={() => {
        scale.set(withSpring(1, motion.spring.press));
      }}
    >
      <Animated.View style={[style, animated]}>{children}</Animated.View>
    </Pressable>
  );
}
