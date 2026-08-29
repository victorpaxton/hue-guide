import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

import { PressableScale } from "@/components/PressableScale";
import { colors, fontFamily, gradients, radius, shadow } from "@/constants/theme";

type Variant = "solid" | "outline" | "ghost";

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  /** Optional leading glyph. Buttons that do a thing read faster with one. */
  icon?: keyof typeof Ionicons.glyphMap;
}

export function PrimaryButton({
  label,
  onPress,
  variant = "solid",
  disabled = false,
  icon,
}: PrimaryButtonProps) {
  const onSolid = variant === "solid";
  const tint = onSolid ? colors.neutral.onDark : colors.neutral.textPrimary;

  const inner = (
    <View style={styles.row}>
      {icon ? <Ionicons name={icon} size={17} color={tint} /> : null}
      <Text style={[styles.label, { color: tint }]}>{label}</Text>
    </View>
  );

  // The gradient needs its own view to paint into, so the solid variant is a
  // different tree rather than a different background colour.
  if (onSolid) {
    return (
      <PressableScale
        onPress={onPress}
        disabled={disabled}
        scaleTo={0.96}
        style={[styles.frame, !disabled && shadow.card, disabled && styles.disabled]}
      >
        <LinearGradient
          colors={[...gradients.indigo]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.base}
        >
          {inner}
        </LinearGradient>
      </PressableScale>
    );
  }

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      scaleTo={0.96}
      style={[styles.base, styles[variant], disabled && styles.disabled]}
    >
      {inner}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: radius.panel,
    // Clips the gradient to the rounded corners.
    overflow: "hidden",
  },
  base: {
    borderRadius: radius.panel,
    // 52pt tall: this is tapped outdoors, one-handed, walking.
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  outline: {
    backgroundColor: colors.neutral.card,
    borderWidth: 1.5,
    borderColor: colors.neutral.border,
  },
  ghost: {
    backgroundColor: colors.neutral.surface,
  },
  disabled: {
    opacity: 0.42,
  },
  label: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
    letterSpacing: -0.1,
  },
});
