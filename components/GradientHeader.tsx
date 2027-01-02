import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { type ReactNode, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { AssetSource } from "@/constants/images";
import { gradients, radius } from "@/constants/theme";

interface GradientHeaderProps {
  children: ReactNode;
  animateCover?: boolean;
  /**
   * Extra room at the bottom for a card that overlaps the header's edge. Pass
   * roughly half the overlapping card's height.
   */
  overlap?: number;
  /**
   * The destination's own photograph, shown behind the veil.
   *
   * Absent falls back to the flat indigo, which is what a destination with no
   * photography gets — and what the two screens that are not about one
   * particular place use by design.
   */
  source?: AssetSource;
}

/**
 * The indigo block at the top of a screen.
 *
 * Every screen was a white card on a near-white page, which is legible and
 * completely inert. One saturated block at the top gives the eye somewhere to
 * land, states the app's colour before any content does, and gives the first
 * card something to overlap — depth that a flat page cannot produce.
 *
 * It runs to the physical top edge and pads itself for the status bar, so the
 * colour goes behind the clock rather than stopping in a band beneath it.
 */
export function GradientHeader({ children, overlap = 0, source, animateCover = false }: GradientHeaderProps) {
  const insets = useSafeAreaInsets();
  const hasCover = source !== undefined;
  const scale = useSharedValue(animateCover ? 1.08 : 1);
  useEffect(() => {
    scale.value = animateCover ? withTiming(1, { duration: 3200 }) : 1;
  }, [animateCover, scale]);
  const coverStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <View
      style={[styles.header, { paddingTop: insets.top + 14, paddingBottom: 20 + overlap }]}
    >
      {hasCover && (
        <Animated.View style={[StyleSheet.absoluteFill, coverStyle]}>
          <Image source={source} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
        </Animated.View>
      )}

      {/* Vertical over a photograph so the darkening tracks the content rows;
          diagonal on the flat fill so a large block has somewhere to travel. */}
      <LinearGradient
        colors={hasCover ? [...gradients.indigoVeil] : [...gradients.indigo]}
        start={hasCover ? { x: 0, y: 0 } : { x: 0, y: 0 }}
        end={hasCover ? { x: 0, y: 1 } : { x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    // Clips the cover photograph to the rounded bottom corners.
    overflow: "hidden",
    borderBottomLeftRadius: radius.hero + 4,
    borderBottomRightRadius: radius.hero + 4,
  },
  content: {
    gap: 4,
  },
});
