import { StyleSheet, Text, View } from "react-native";

import { s } from "@/constants/strings";
import { colors, radius } from "@/constants/theme";
import type { Lang } from "@/types/heritage";
import type { StringKey } from "@/constants/strings";

interface MapUnavailableProps {
  lang: Lang;
  /** Which reason to state — the browser, or Expo Go. */
  reason: Extract<StringKey, "mapNativeOnly" | "mapNeedsBuild">;
}

/**
 * Stands in for the map where it cannot render.
 *
 * Two places need this and they must not drift apart: the web bundle, where
 * MapLibre's native views do not exist at all, and Expo Go, where they are
 * simply not one of the modules that client was built with. Same frame, same
 * height, different sentence.
 */
export function MapUnavailable({ lang, reason }: MapUnavailableProps) {
  return (
    <View style={styles.frame}>
      <Text className="caption" style={styles.text}>
        {s(reason, lang)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    height: 240,
    borderRadius: radius.card,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    backgroundColor: colors.neutral.surface,
  },
  text: {
    textAlign: "center",
  },
});
