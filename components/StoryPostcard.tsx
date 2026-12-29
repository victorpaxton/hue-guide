import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import Animated, { type SharedValue } from "react-native-reanimated";

import { HeroImage } from "@/components/HeroImage";
import { PressableScale } from "@/components/PressableScale";
import { getStopPhoto } from "@/constants/images";
import { colors, radius, shadow } from "@/constants/theme";
import { usePostcard } from "@/hooks/usePostcard";
import { t } from "@/lib/content";
import type { GuideStory, Lang } from "@/types/heritage";

interface StoryPostcardProps {
  story: GuideStory;
  lang: Lang;
  stamped: boolean;
  scrollY: SharedValue<number>;
  onPlay: () => void;
}

export function StoryPostcard({ story, lang, stamped, scrollY, onPlay }: StoryPostcardProps) {
  const { card, onLayout, photoStyle } = usePostcard(scrollY);
  return (
    <Animated.View ref={card} onLayout={onLayout} collapsable={false} style={[styles.card, shadow.card]}>
      <PressableScale accessibilityLabel={t(story.name, lang)} onPress={onPlay} scaleTo={0.985}>
        <HeroImage
          source={getStopPhoto(story.id)}
          photoStyle={photoStyle}
          height={215}
          overlay={
            <>
              {stamped ? (
                <View style={styles.seal}>
                  <Ionicons name="ribbon" size={20} color={colors.primary.gold} />
                </View>
              ) : <View />}
              <View style={styles.play}>
                <Ionicons name="play" size={22} color={colors.neutral.onDark} />
              </View>
            </>
          }
        >
          <Text className="h2 text-white">{t(story.name, lang)}</Text>
          <Text className="body-sm text-white mt-1">{t(story.summary, lang)}</Text>
        </HeroImage>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.neutral.card, borderRadius: radius.hero, overflow: "hidden" },
  play: {
    width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center",
    backgroundColor: "rgba(15,12,9,0.62)",
  },
  seal: { borderRadius: 20, padding: 8, backgroundColor: colors.primary.goldWash },
});
