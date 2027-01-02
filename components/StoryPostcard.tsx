import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import type { ReactNode } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, { type SharedValue } from "react-native-reanimated";

import { PressableScale } from "@/components/PressableScale";
import { getStopPhoto } from "@/constants/images";
import { colors, radius, shadow } from "@/constants/theme";
import { usePostcard } from "@/hooks/usePostcard";
import { t } from "@/lib/content";
import type { GuideStory, Lang } from "@/types/heritage";

interface StoryPostcardProps {
  story: GuideStory;
  topic: string;
  index: number;
  lang: Lang;
  stamped: boolean;
  scrollY: SharedValue<number>;
  onPlay: () => void;
}

/** Same story, narration and earned state in every setting. Only the framing changes. */
export function StoryPostcard({
  story,
  topic,
  index,
  lang,
  stamped,
  scrollY,
  onPlay,
}: StoryPostcardProps) {
  const { card, onLayout, photoStyle } = usePostcard(scrollY, topic === "nature");
  const name = t(story.name, lang);
  const hook = t(story.summary, lang);
  const odd = index % 2 === 1;
  const plate = topic === "food";
  const print = topic === "crafts";
  const photo = (
    <Animated.View style={[StyleSheet.absoluteFill, photoStyle]}>
      <Image source={getStopPhoto(story.id)} style={StyleSheet.absoluteFill} contentFit="cover" />
    </Animated.View>
  );
  const seal = stamped && (
    <View style={styles.seal}>
      <Ionicons name="ribbon" size={16} color={colors.primary.gold} />
    </View>
  );
  const caption = (
    <View style={styles.caption}>
      <Text className="h4 text-center">{name}</Text>
      <Text className="caption text-center text-text-secondary">{hook}</Text>
    </View>
  );
  return (
    <Animated.View
      ref={card}
      onLayout={onLayout}
      collapsable={false}
      style={[
        plate && styles.place,
        plate && odd && styles.stagger,
        print && styles.print,
        print && index === 0 && styles.lead,
      ]}
    >
      <PressableScale accessibilityLabel={name} onPress={onPlay} scaleTo={0.975}>
        {plate ? (
          <View style={styles.setting}>
            <View style={[styles.plate, shadow.raised]}>
              <Image
                source={require("@/assets/images/atlas/porcelain.svg")}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.dish}>{photo}</View>
              {seal}
              <View style={styles.platePlay}>
                <Listen />
              </View>
            </View>
            {caption}
          </View>
        ) : print ? (
          <View style={index === 0 ? styles.spread : undefined}>
            <View
              style={[
                styles.paper,
                shadow.raised,
                index === 0 && styles.paperLead,
                { transform: [{ rotate: odd ? "2deg" : "-2deg" }] },
              ]}
            >
              <View style={styles.printPhoto}>{photo}</View>
              <Image source={require("@/assets/images/atlas/tape.svg")} style={styles.tape} />
              {seal}
              <View style={styles.printPlay}>
                <Listen />
              </View>
            </View>
            {caption}
          </View>
        ) : topic === "arts" ? (
          <View style={[styles.exhibit, odd && styles.reverse]}>
            <View style={[styles.arch, styles.archFrame]}>
              <View style={[styles.arch, styles.archPhoto]}>{photo}</View>
              {seal}
            </View>
            <View style={styles.plaque}>
              <Image source={require("@/assets/images/atlas/curtain.svg")} style={styles.cloud} />
              <Text className="h3 text-center text-white">{name}</Text>
              <Text className="body-sm text-center text-surface">{hook}</Text>
              <Listen />
            </View>
          </View>
        ) : (
          <Landscape name={name} hook={hook} alternate={odd}>
            {photo}
            {seal}
          </Landscape>
        )}
      </PressableScale>
    </Animated.View>
  );
}

function Listen() {
  return (
    <View style={styles.play}>
      <Ionicons name="play" size={14} color={colors.neutral.onDark} />
    </View>
  );
}

interface LandscapeProps {
  name: string;
  hook: string;
  alternate: boolean;
  children: ReactNode;
}

function Landscape({ name, hook, alternate, children }: LandscapeProps) {
  const { height } = useWindowDimensions();
  return (
    <View style={[styles.landscape, { minHeight: Math.min(510, Math.max(300, height * 0.58)) }]}>
      {children}
      <LinearGradient
        colors={["rgba(20,39,38,0.24)", "transparent", "rgba(11,35,37,0.91)"]}
        locations={[0, 0.37, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Image source={require("@/assets/images/atlas/birds.svg")} style={styles.birds} />
      <View className="flex-row items-center gap-3 px-5">
        <View className="flex-1 gap-1">
          <Text className="h1 text-white">{name}</Text>
          <Text className="body-md text-white">{hook}</Text>
        </View>
        <Ionicons name="play-circle-outline" size={38} color={colors.neutral.onDark} />
      </View>
      <Image
        source={require("@/assets/images/atlas/waves.svg")}
        contentFit="fill"
        style={[styles.waves, alternate && styles.mirror]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  seal: {
    position: "absolute",
    top: 6,
    left: 6,
    backgroundColor: colors.primary.goldWash,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    ...shadow.card,
  },
  play: {
    height: 35,
    width: 35,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.neutral.background,
    backgroundColor: colors.primary.indigo,
    paddingLeft: 2,
  },
  caption: { alignItems: "center", gap: 2, marginTop: 10, flexShrink: 1 },
  place: { width: "50%", paddingHorizontal: 5, paddingTop: 5, marginBottom: 18 },
  stagger: { marginTop: 28 },
  setting: { alignItems: "center" },
  plate: {
    width: "100%",
    maxWidth: 245,
    aspectRatio: 1,
    borderRadius: 200,
    backgroundColor: colors.neutral.card,
  },
  dish: {
    position: "absolute",
    top: "12%",
    left: "12%",
    right: "12%",
    bottom: "12%",
    overflow: "hidden",
    borderRadius: 180,
    backgroundColor: colors.neutral.surface,
  },
  platePlay: { position: "absolute", bottom: "3%", right: "3%" },
  print: { width: "50%", paddingHorizontal: 8, marginVertical: 16 },
  lead: { width: "100%", marginBottom: 22 },
  spread: { flexDirection: "row", alignItems: "center", gap: 18 },
  paper: { padding: 6, paddingBottom: 12, backgroundColor: colors.neutral.card, alignItems: "center" },
  paperLead: { width: "54%" },
  printPhoto: {
    width: "100%",
    aspectRatio: 1.08,
    backgroundColor: colors.neutral.surface,
    overflow: "hidden",
  },
  printPlay: { position: "absolute", bottom: 3, right: 4 },
  tape: { width: 80, height: 19, position: "absolute", top: -9, transform: [{ rotate: "-4deg" }] },
  exhibit: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    gap: 15,
    backgroundColor: colors.primary.indigoDeep,
  },
  reverse: { flexDirection: "row-reverse" },
  arch: { borderTopLeftRadius: 200, borderTopRightRadius: 200 },
  archFrame: {
    width: "47%",
    aspectRatio: 0.73,
    padding: 5,
    borderColor: colors.map.stoneEdge,
    borderWidth: 1,
  },
  archPhoto: { flex: 1, overflow: "hidden", backgroundColor: colors.neutral.surface },
  plaque: { flex: 1, alignItems: "center", gap: 8, paddingVertical: 6 },
  cloud: { width: 70, height: 35 },
  landscape: {
    justifyContent: "flex-end",
    borderTopLeftRadius: radius.hero,
    borderTopRightRadius: radius.hero,
    backgroundColor: colors.map.waterInk,
    overflow: "hidden",
    marginBottom: 10,
  },
  birds: { position: "absolute", top: 24, right: 18, width: 100, height: 56 },
  waves: { width: "100%", height: 48, marginBottom: -1 },
  mirror: { transform: [{ scaleX: -1 }] },
});
