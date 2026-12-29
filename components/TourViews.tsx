import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { s } from "@/constants/strings";
import { colors, fontFamily, radius } from "@/constants/theme";
import type { Lang } from "@/types/heritage";

interface TourViewsProps {
  lang: Lang;
  coverage: string;
  active: string;
  select: (view: string) => void;
}

export function TourViews({ lang, coverage, active, select }: TourViewsProps) {
  return (
    <View style={styles.row}>
      {["2D", "3D", "360°"].map((view, i) => (
        <Pressable
          key={view}
          accessibilityRole="button"
          accessibilityState={{ selected: active === view }}
          accessibilityLabel={s(
            i === 0 ? "mapOverview" : i === 1 ? "mapTour" : coverage ? "viewPanorama" : "tourEnter",
            lang,
          )}
          onPress={() => select(view)}
          style={[styles.chip, active === view && styles.selected]}
        >
          <Ionicons
            name={i === 0 ? "map-outline" : i === 1 ? "cube-outline" : "globe-outline"}
            size={17}
            color={active === view ? colors.neutral.onDark : colors.primary.indigo}
          />
          <Text style={[styles.label, active === view && styles.light]}>
            {i === 2 && !coverage ? s("tourEnter", lang) : view}
          </Text>
        </Pressable>
      ))}
      {!!coverage && (
        <Text className="caption flex-1">
          {coverage} {s("tourCoverage", lang)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    padding: 6,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.card,
  },
  chip: {
    flexDirection: "row",
    gap: 4,
    minHeight: 44,
    alignItems: "center",
    paddingHorizontal: 9,
    borderRadius: 22,
  },
  selected: { backgroundColor: colors.primary.indigo },
  label: { fontFamily: fontFamily.bold, color: colors.primary.indigoDeep, fontSize: 13 },
  light: { color: colors.neutral.onDark },
});
