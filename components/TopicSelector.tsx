import { Image } from "expo-image";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import Animated, { FadeInDown, useReducedMotion } from "react-native-reanimated";

import { colors, fontFamily } from "@/constants/theme";
import { guideTopics } from "@/constants/topics";
import type { Lang } from "@/types/heritage";

interface TopicSelectorProps {
  lang: Lang;
  selected: string;
  onSelect: (id: string) => void;
  progress?: Record<string, string>;
}

export function TopicSelector({ lang, selected, onSelect, progress }: TopicSelectorProps) {
  const reduced = useReducedMotion();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.themes}>
      {guideTopics(lang).map((topic) => {
        const { id } = topic;
        const active = selected === id;
        return (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityLabel={topic.label}
            accessibilityValue={progress ? { text: progress[id] } : undefined}
            accessibilityState={{ selected: active }}
            aria-pressed={active}
            onPress={() => onSelect(id)}
            style={styles.theme}
          >
            <Animated.View
              key={String(active)}
              entering={active && !reduced ? FadeInDown.duration(220) : undefined}
              style={[styles.topicIcon, active && styles.selected]}
            >
              <Image
                source={topic.icon}
                style={styles.glyph}
                tintColor={active ? colors.neutral.background : undefined}
              />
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
    width: 40,
    height: 40,
    marginVertical: 4,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.surface,
  },
  glyph: { width: 22, height: 22 },
  topicLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 11,
    lineHeight: 17,
    color: colors.neutral.textSecondary,
    textAlign: "center",
  },
  activeLabel: { color: colors.primary.indigo, fontFamily: fontFamily.bold },
  selected: { backgroundColor: colors.primary.indigo },
  progress: {
    color: colors.neutral.textSecondary,
    fontSize: 11,
    marginTop: -5,
    fontFamily: fontFamily.medium,
  },
});
