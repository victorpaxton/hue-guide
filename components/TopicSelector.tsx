import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import Animated, { FadeInDown, useReducedMotion } from "react-native-reanimated";

import { s } from "@/constants/strings";
import { colors, fontFamily } from "@/constants/theme";
import { collections } from "@/lib/content";
import type { Lang } from "@/types/heritage";

interface TopicSelectorProps {
  lang: Lang;
  selected: string;
  onSelect: (id: string) => void;
  progress?: Record<string, string>;
}

export function TopicSelector({ lang, selected, onSelect, progress }: TopicSelectorProps) {
  const reduced = useReducedMotion();
  const topics: Record<string, { icon: React.ComponentProps<typeof Ionicons>["name"]; label: string }> = {
    history: { icon: "library-outline", label: s("historyTab", lang) },
    nature: { icon: "leaf-outline", label: s("natureTab", lang) },
    food: { icon: "restaurant-outline", label: s("foodTab", lang) },
    arts: { icon: "musical-notes-outline", label: s("artsTab", lang) },
    crafts: { icon: "color-palette-outline", label: s("craftsTab", lang) },
  };
  const themes = ["history", ...collections.map(group => group.id)];
  return (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.themes}
  >
    {themes.map((id) => {
      const topic = topics[id];
      const active = selected === id;
      return (
        <Pressable
          key={id}
          accessibilityRole="button"
          accessibilityLabel={topic.label}
          accessibilityValue={progress ? { text: progress[id] } : undefined}
          accessibilityState={{ selected: active }}
          onPress={() => onSelect(id)}
          style={styles.theme}
        >
          <Animated.View
            key={String(active)}
            entering={active && !reduced ? FadeInDown.duration(220) : undefined}
            style={[styles.topicIcon, active && styles.selected]}
          >
            <Ionicons name={topic.icon} size={23}
              color={active ? colors.neutral.onDark : colors.primary.indigoDeep} />
          </Animated.View>
          <Text style={[styles.topicLabel, active && styles.activeLabel]}>{topic.label}</Text>
          {progress && <Text style={styles.progress}>{progress[id]}</Text>}
        </Pressable>
      );
    })}
  </ScrollView>

  );
}

const styles = StyleSheet.create({
  themes: { flexGrow: 1, justifyContent: "space-around", paddingVertical: 2 },
  theme: { flexGrow: 1, flexBasis: 0, minWidth: 57, alignItems: "center", gap: 7 },
  topicIcon: {
    width: 48, height: 48, borderRadius: 24,
    alignItems: "center", justifyContent: "center",
    backgroundColor: colors.neutral.surface,
  },
  topicLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 11, lineHeight: 17,
    color: colors.neutral.textSecondary,
    textAlign: "center",
  },
  activeLabel: { color: colors.primary.indigo, fontFamily: fontFamily.bold },
  selected: { backgroundColor: colors.primary.indigo },
  progress: { color: colors.neutral.textSecondary, fontSize: 11, marginTop: -5, fontFamily: fontFamily.medium },
});
