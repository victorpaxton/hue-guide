import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { s } from "@/constants/strings";
import { colors, fontFamily, shadow } from "@/constants/theme";
import type { useTourCamera } from "@/hooks/useTourCamera";
import type { Lang } from "@/types/heritage";

interface TourControlsProps {
  lang: Lang;
  hideToggle?: boolean;
  tour: ReturnType<typeof useTourCamera>;
}

export function TourControls({ lang, tour, hideToggle }: TourControlsProps) {
  return (
    <View style={styles.controls}>
      {!hideToggle && <Pressable
        accessibilityRole="button"
        accessibilityLabel={s(tour.tilted ? "mapOverview" : "mapTour", lang)}
        onPress={tour.toggle}
        style={[styles.button, shadow.card, tour.tilted && styles.active]}
      >
        <Ionicons
          name={tour.tilted ? "map-outline" : "cube-outline"}
          size={14}
          color={tour.tilted ? colors.neutral.onDark : colors.primary.indigo}
        />
        <Text style={[styles.label, tour.tilted && styles.light]}>{tour.tilted ? "2D" : "3D"}</Text>
      </Pressable>}
      {tour.exploring && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s("mapFollow", lang)}
          onPress={tour.recenter}
          style={[styles.button, shadow.card]}
        >
          <Ionicons name="locate" size={16} color={colors.primary.indigo} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  controls: { position: "absolute", right: 8, top: 8, gap: 8, alignItems: "flex-end" },
  button: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5,
    minHeight: 44, minWidth: 44, paddingHorizontal: 11, borderRadius: 22,
    backgroundColor: colors.neutral.card,
  },
  active: { backgroundColor: colors.primary.indigo },
  label: { fontFamily: fontFamily.bold, fontSize: 13, color: colors.primary.indigoDeep },
  light: { color: colors.neutral.onDark },
});
