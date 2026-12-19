import { Ionicons } from "@expo/vector-icons";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { s } from "@/constants/strings";
import { colors, fontFamily, radius, shadow } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

interface SegmentedProps<T extends string> {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

/**
 * A segmented control rather than a pair of buttons.
 *
 * Two full-width solid buttons side by side read as two separate actions; a
 * segment with a sliding selection reads as one setting with two states, which
 * is what these actually are. Local to this screen because it is the only place
 * a setting is chosen.
 */
function Segmented<T extends string>({ value, options, onChange }: SegmentedProps<T>) {
  return (
    <View style={styles.segment}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <TouchableOpacity
            key={option.value}
            activeOpacity={0.85}
            onPress={() => onChange(option.value)}
            style={[styles.segmentItem, active && styles.segmentItemActive, active && shadow.card]}
          >
            <Text style={[styles.segmentLabel, active && styles.segmentLabelActive]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function SettingsScreen() {
  const lang = useAppStore((state) => state.lang);
  const setLang = useAppStore((state) => state.setLang);
  const locationMode = useAppStore((state) => state.locationMode);
  const setLocationMode = useAppStore((state) => state.setLocationMode);
  const resetProgress = useAppStore((state) => state.resetProgress);

// Every stamp and passport photo, gone on one tap, with no way back.
const confirmReset = () => {
  // Alert.alert with buttons is a no-op on web, so use the browser's own confirm there.
  if (Platform.OS === "web") {
    if (window.confirm(`${s("resetProgress", lang)}\n\n${s("resetWarning", lang)}`)) {
      resetProgress();
    }
    return;
  }
  Alert.alert(s("resetProgress", lang), s("resetWarning", lang), [
    { text: s("cancel", lang), style: "cancel" },
    { text: s("resetProgress", lang), style: "destructive", onPress: resetProgress },
  ]);
};

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View className="gap-3">
        <Text className="overline">{s("language", lang)}</Text>
        <Segmented
          value={lang}
          onChange={setLang}
          options={[
            { value: "vi", label: "Tiếng Việt" },
            { value: "en", label: "English" },
          ]}
        />
      </View>

      <View className="gap-3">
        <Text className="overline">{s("locationSource", lang)}</Text>
        <Segmented
          value={locationMode}
          onChange={setLocationMode}
          options={[
            { value: "real", label: s("realGps", lang) },
            { value: "sofa", label: s("sofaMode", lang) },
          ]}
        />
        <View style={styles.hint}>
          <Ionicons name="information-circle-outline" size={15} color={colors.primary.indigo} />
          <Text className="caption flex-1">{s("sofaModeHint", lang)}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <TouchableOpacity activeOpacity={0.85} onPress={confirmReset} style={styles.danger}>
        <Ionicons name="trash-outline" size={17} color={colors.semantic.error} />
        <Text style={styles.dangerLabel}>{s("resetProgress", lang)}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  content: {
    padding: 16,
    gap: 26,
    paddingBottom: 40,
  },
  segment: {
    flexDirection: "row",
    gap: 4,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.panel,
    padding: 4,
  },
  segmentItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: radius.control,
  },
  segmentItemActive: {
    backgroundColor: colors.neutral.card,
  },
  segmentLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    color: colors.neutral.textSecondary,
  },
  segmentLabelActive: {
    fontFamily: fontFamily.semiBold,
    color: colors.primary.indigo,
  },
  hint: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: colors.primary.indigoWash,
    borderRadius: radius.control,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.neutral.border,
  },
  danger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.semantic.errorWash,
    borderRadius: radius.panel,
    paddingVertical: 15,
  },
  dangerLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
    color: colors.semantic.error,
  },
});
