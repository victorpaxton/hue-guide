import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { getRoutePhoto, getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, fontFamily, shadow } from "@/constants/theme";
import { guideTopics } from "@/constants/topics";
import { routes } from "@/lib/content";
import type { Lang } from "@/types/heritage";

interface HeritageFanProps {
  lang: Lang;
  selected: string;
  onSelect: (id: string) => void;
  scrollY: SharedValue<number>;
  reveal: number;
  spread: number;
}

export function HeritageFan({ lang, selected, onSelect, scrollY, reveal, spread }: HeritageFanProps) {
  const topics = guideTopics(lang);
  // Accounts are web-only. This is not a stamp category or avatar.
  if (Platform.OS === "web")
    topics.push({
      id: "activities",
      label: s("activitiesTab", lang),
      icon: require("@/assets/images/atlas/fan-activities.svg"),
      story: "le-loi-hue.quoc-hoc",
    });
  const reduced = useReducedMotion();
  const entrance = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    entrance.value = reduced ? 1 : withTiming(1, { duration: 640 });
  }, [entrance, reduced]);
  const open = useDerivedValue(() => {
    const amount = Math.max(0, Math.min(1, (reveal - scrollY.value) / (reveal * 0.78)));
    return amount;
  });
  // Only change the space above the marks. Each leaf remains the same button
  // when the fan folds away, including its focus and screen reader selection.
  return (
    <View style={styles.tray}>
      <View style={styles.row}>
        {topics.map(({ id, label, icon, story }, index) => (
          <Leaf
            key={id}
            id={id}
            label={label}
            icon={icon}
            story={story}
            selected={id === selected}
            open={open}
            position={index - (topics.length - 1) / 2}
            spread={spread}
            entrance={entrance}
            onSelect={onSelect}
          />
        ))}
      </View>
    </View>
  );
}

interface LeafProps {
  id: string;
  label: string;
  icon: number;
  story?: string;
  selected: boolean;
  open: SharedValue<number>;
  position: number;
  entrance: SharedValue<number>;
  spread: number;
  onSelect: (id: string) => void;
}

function Leaf({
  id,
  label,
  icon,
  story,
  selected,
  open,
  position,
  spread,
  entrance,
  onSelect,
}: LeafProps) {
  const art = useAnimatedStyle(() => ({
    opacity: Math.min(1, open.value * 2) * entrance.value,
    transform: [
      {
        translateY:
          (1 - open.value * entrance.value) * spread * 0.62 +
          (position ** 2 * 3.25 - (selected ? 6 : 0)) * open.value,
      },
      { rotate: `${position * 7 * open.value * entrance.value}deg` },
      { scale: open.value * (selected ? 1.06 : 1) },
    ],
  }));
  const hitArea = useAnimatedStyle(() => ({ paddingTop: spread * open.value }));
  return (
    <View style={styles.leaf}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected }}
        aria-pressed={selected}
        onPress={() => onSelect(id)}
      >
        <Animated.View style={[styles.leafBody, hitArea]}>
          <Animated.View
            pointerEvents="none"
            style={[
              styles.photo,
              shadow.raised,
              { height: spread + 12 },
              selected && styles.chosen,
              art,
            ]}
          >
            <View style={styles.window}>
              <Image
                source={story ? getStopPhoto(story) : getRoutePhoto(routes[0].id)}
                contentFit="cover"
                style={StyleSheet.absoluteFill}
              />
              <LinearGradient
                colors={["transparent", "rgba(30,16,9,0.45)"]}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.fold} />
            </View>
          </Animated.View>
          <View style={[styles.mark, selected && styles.chosen]}>
            <Image
              source={icon}
              style={styles.glyph}
              tintColor={selected ? colors.neutral.background : undefined}
            />
          </View>
        </Animated.View>
        <Text style={[styles.label, selected && styles.active]}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tray: {
    backgroundColor: colors.neutral.background,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingTop: 12,
    paddingBottom: 10,
    paddingHorizontal: 10,
    overflow: "hidden",
  },
  row: { flexDirection: "row", maxWidth: 510, width: "100%", alignSelf: "center" },
  leaf: { flex: 1 },
  leafBody: { alignItems: "center" },
  photo: {
    position: "absolute",
    bottom: 18,
    width: "94%",
    maxWidth: 85,
    backgroundColor: colors.neutral.card,
    borderRadius: 13,
    padding: 3,
  },
  window: { flex: 1, overflow: "hidden", borderRadius: 10 },
  fold: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  mark: {
    width: 32,
    height: 32,
    marginVertical: 3,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.surface,
    borderWidth: 2,
    borderColor: colors.neutral.background,
  },
  chosen: { backgroundColor: colors.primary.indigo },
  glyph: { width: 20, height: 20 },
  label: {
    marginTop: 5,
    textAlign: "center",
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fontFamily.medium,
    color: colors.neutral.textPrimary,
  },
  active: { fontFamily: fontFamily.bold, color: colors.primary.indigo },
});
