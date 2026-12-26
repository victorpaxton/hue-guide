import { Ionicons } from "@expo/vector-icons";
import { Fragment, useState } from "react";
import { Alert, Linking, Pressable, Text, View } from "react-native";
import Animated, { LinearTransition } from "react-native-reanimated";

import { s } from "@/constants/strings";
import { colors, motion } from "@/constants/theme";
import type { Lang, StoryCitation } from "@/types/heritage";

interface StoryTextProps {
  story: string;
  citations?: StoryCitation[];
  lang: Lang;
  onCollapse: () => void;
}

export function StoryText({ story, citations = [], lang, onCollapse }: StoryTextProps) {
  const [expanded, setExpanded] = useState(false);
  const words = story.trim().split(/\s+/).length;
  const content = (
    <>
      {citations.map(({ offset, source: { publisher, title, url } }, index) => (
        <Fragment key={index}>
          {story.slice(citations[index - 1]?.offset[lang] ?? 0, offset[lang])}
          {" "}
          <Text
            accessibilityRole={url ? "link" : undefined}
            accessibilityLabel={title}
            className="body-sm text-indigo underline"
            onPress={url
              ? () => Linking.openURL(url).catch(() => Alert.alert(s("linkError", lang)))
              : undefined}
          >
            [{publisher ?? title}]
          </Text>
        </Fragment>
      ))}
      {story.slice(citations.at(-1)?.offset[lang] ?? 0)}
    </>
  );
  if (words < 100) return <Text className="body-lg text-justify">{content}</Text>;

  // Vietnamese whitespace separates syllables, English whitespace separates words.
  const minutes = Math.max(1, Math.round(words / (lang === "vi" ? 190 : 145)));
  return (
    <Animated.View layout={LinearTransition.duration(motion.duration.base)} style={{ overflow: "hidden" }}>
      <View className="flex-row items-center gap-2 mb-2">
        <Ionicons name="headset-outline" size={16} color={colors.neutral.textSecondary} />
        <Text className="caption">≈ {minutes} {s("minutes", lang)}</Text>
      </View>
      <Text className="body-lg text-justify" numberOfLines={expanded ? undefined : 6}>{content}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => {
          if (expanded) onCollapse();
          setExpanded(!expanded);
        }}
      >
        <View className="flex-row items-center justify-center gap-2 py-3">
          <Text className="body-md text-indigo">{s(expanded ? "collapseStory" : "expandStory", lang)}</Text>
          <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={16} color={colors.primary.indigo} />
        </View>
      </Pressable>
    </Animated.View>
  );
}
