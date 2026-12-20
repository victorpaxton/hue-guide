import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";

import { colors, fontFamily } from "@/constants/theme";

interface StopSealProps {
  order: number;
  stamped: boolean;
  nearby: boolean;
  playing: boolean;
}

function Pulse({ walker = false }: { walker?: boolean }) {
  const reduceMotion = useReducedMotion();
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.pulse,
        walker && styles.walkerPulse,
        !reduceMotion && {
          animationName: {
            from: { opacity: 0.32, transform: [{ scale: 0.72 }] },
            to: { opacity: 0, transform: [{ scale: 1 }] },
          },
          animationDuration: 1900,
          animationIterationCount: "infinite",
        },
      ]}
    />
  );
}

function SoundBars() {
  const reduceMotion = useReducedMotion();
  return (
    <View style={styles.sound}>
      {[6, 11, 8].map((height, i) => (
        <Animated.View
          key={height}
          style={[
            styles.bar,
            { height },
            !reduceMotion && {
              animationName: {
                from: { transform: [{ scaleY: 0.4 }] },
                to: { transform: [{ scaleY: 1 }] },
              },
              animationDuration: 340 + i * 90,
              animationDirection: "alternate",
              animationIterationCount: "infinite",
            },
          ]}
        />
      ))}
    </View>
  );
}

// Keep the coordinate at the centre of the seal, even with both badges visible.
export function StopSeal({ order, stamped, nearby, playing }: StopSealProps) {
  const active = nearby || playing;
  const ink = active
    ? colors.neutral.card
    : stamped
      ? colors.neutral.textPrimary
      : colors.primary.indigoDeep;
  const edge = stamped && !active ? colors.primary.gold : colors.primary.indigo;
  return (
    <View pointerEvents="none" style={[styles.target, !active && styles.compact]}>
      {nearby && <Pulse />}
      <View
        style={[
          styles.seal,
          { borderColor: edge },
          stamped && styles.stamped,
          active && styles.active,
        ]}
      >
        <View style={[styles.inset, { borderColor: active ? ink : edge }]}>
          <Text allowFontScaling={false} style={[styles.number, { color: ink }]}>
            {order}
          </Text>
        </View>
      </View>
      {stamped && (
        <View style={[styles.check, !active && styles.compactCheck]}>
          <Ionicons name="checkmark-sharp" size={12} color={colors.neutral.onDark} />
        </View>
      )}
      {playing && <SoundBars />}
    </View>
  );
}

export function WalkerMarker() {
  return (
    <View pointerEvents="none" style={styles.target}>
      <Pulse walker />
      <View style={styles.walker} />
    </View>
  );
}

export function MapStopLabel({ name }: { name: string }) {
  return (
    <View pointerEvents="none" style={styles.label}>
      <Text numberOfLines={1} style={styles.labelText}>
        {name}
      </Text>
    </View>
  );
}

const lift = {
  shadowColor: colors.neutral.textPrimary,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.24,
  shadowRadius: 3,
  elevation: 3,
};

const styles = StyleSheet.create({
  target: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  // Adjacent stops in Đại Nội are only about 20px apart at overview zoom.
  compact: { width: 32, height: 32 },
  compactCheck: { bottom: -3, right: -4 },
  pulse: {
    position: "absolute",
    width: 44,
    height: 44,
    borderRadius: 14,
    opacity: 0.18,
    backgroundColor: colors.primary.indigo,
  },
  walkerPulse: { backgroundColor: colors.semantic.success, borderRadius: 22 },
  seal: {
    ...lift,
    width: 26,
    height: 26,
    padding: 1,
    backgroundColor: colors.neutral.card,
    borderRadius: 8,
    borderWidth: 2,
  },
  inset: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  stamped: { backgroundColor: colors.primary.goldWash },
  active: { width: 33, height: 33, backgroundColor: colors.primary.indigo },
  number: { fontFamily: fontFamily.bold, fontSize: 13, lineHeight: 17, includeFontPadding: false },
  check: {
    position: "absolute",
    bottom: 1,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.gold,
    borderWidth: 1,
    borderColor: colors.neutral.card,
    elevation: 4,
  },
  sound: {
    position: "absolute",
    top: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    width: 18,
    height: 16,
    borderRadius: 6,
    backgroundColor: colors.primary.indigoDeep,
    borderWidth: 1,
    borderColor: colors.neutral.card,
    elevation: 4,
  },
  bar: { width: 2, borderRadius: 1, backgroundColor: colors.neutral.card },
  walker: {
    ...lift,
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 3,
    borderColor: colors.neutral.onDark,
    backgroundColor: colors.semantic.success,
  },
  label: {
    ...lift,
    position: "absolute",
    top: 8,
    left: 10,
    maxWidth: "80%",
    backgroundColor: colors.neutral.card,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  labelText: {
    fontFamily: fontFamily.bold,
    color: colors.primary.indigoDeep,
    fontSize: 12,
    lineHeight: 18,
  },
});
