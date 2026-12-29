import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, useReducedMotion, useSharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GradientHeader } from "@/components/GradientHeader";
import { JourneyPostcard } from "@/components/JourneyPostcard";
import { MiniPlayer } from "@/components/MiniPlayer";
import { useNarration } from "@/components/NarrationProvider";
import { PressableScale } from "@/components/PressableScale";
import { StoryPostcard } from "@/components/StoryPostcard";
import { TopicSelector } from "@/components/TopicSelector";
import { getRoutePhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import {
  colors,
  fontFamily,
  fontSize,
  lineHeight,
  motion,
  radius,
  shadow,
  tabBar,
} from "@/constants/theme";
import { allStories, collections, routes, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";
import type { Route } from "@/types/heritage";

/** How far the progress card rides up over the header's bottom edge. */
const CARD_OVERLAP = 44;

/**
 * The way in.
 *
 * The app opened straight into Đại Nội while the data model already described
 * a list of destinations; this is where that list surfaces. Choosing one sets
 * it as active, and the tabs behind this screen work on whatever is chosen.
 */
export default function DestinationsScreen() {
  const lang = useAppStore((state) => state.lang);
  const setLang = useAppStore((state) => state.setLang);
  const stamps = useAppStore((state) => state.stamps);
  const setActiveRoute = useAppStore((state) => state.setActiveRoute);

  const stampedIds = Object.keys(stamps);
  const totalStops = allStories.length;
  const [selected, setSelected] = useState("history");
  const collection = collections.find(group => group.id === selected);
  const reduced = useReducedMotion();
  const narration = useNarration();
  const showPlayer = Boolean(narration.activeStopId) && narration.progress < 1;

  const scrollY = useSharedValue(0);
  const insets = useSafeAreaInsets();

  const open = (route: Route) => {
    setActiveRoute(route.id);
    router.push("/route");
  };

  return (
    <View style={styles.screen}>
      {/* The header paints behind the status bar, so its glyphs have to invert. */}
      <StatusBar style="light" />

      <Animated.ScrollView
        onScroll={(event) => { scrollY.value = event.nativeEvent.contentOffset.y; }}
        scrollEventThrottle={32}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + 24 + (showPlayer ? 84 : 0) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <GradientHeader overlap={CARD_OVERLAP} source={getRoutePhoto("le-loi-hue")} animateCover={!reduced}>
          <View className="flex-row items-start justify-between gap-2">
            <View className="flex-1 py-2">
              <View className="flex-row items-center gap-2 mb-2">
                <Image
                  source={require("@/public/icon-192.png")}
                  accessibilityLabel="Logo Hue Guide"
                  style={styles.logo}
                />
                <Text style={styles.brand}>HUE GUIDE</Text>
              </View>
            </View>

            <PressableScale
              onPress={() => router.push("/assistant")}
              accessibilityLabel={s("assistantTitle", lang)}
              style={styles.assistant}
            >
              <MaterialCommunityIcons name="robot-happy-outline" size={23} color={colors.neutral.onDark} />
            </PressableScale>

            <PressableScale
              onPress={() => {
                if (narration.playing && narration.activeStopId) narration.toggle(narration.activeStopId);
                setLang(lang === "vi" ? "en" : "vi");
              }}
              scaleTo={0.92}
              style={styles.langPill}
            >
              <Text style={styles.langLabel}>{lang.toUpperCase()}</Text>
            </PressableScale>
          </View>
          <Text style={styles.headerSub}>{s("destinationsIntro", lang)}</Text>
        </GradientHeader>

        <View style={styles.body}>
          {/* Lifted over the header's edge. Overlap is the cheapest depth there
              is, and it puts the one number the visitor cares about at the seam
              between the two halves of the screen. */}
          <Animated.View
            entering={reduced ? undefined : FadeInDown.duration(motion.duration.base)}
            style={{ marginTop: -CARD_OVERLAP }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={s("passportTitle", lang)}
              onPress={() => router.push("/passport")}
              style={[styles.summary, shadow.raised]}
            >
              <View style={styles.summaryIcon}>
                <Ionicons name="ribbon" size={19} color={colors.primary.gold} />
              </View>
              <View className="flex-1">
                <Text className="h4">
                  {stampedIds.length}/{totalStops} {s("stamps", lang).toLowerCase()}
                </Text>
                <View style={styles.summaryTrack}>
                  <View
                    style={[
                      styles.summaryFill,
                      { width: `${totalStops ? (stampedIds.length / totalStops) * 100 : 0}%` },
                    ]}
                  />
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.primary.indigo} />
            </Pressable>
          </Animated.View>

          <TopicSelector lang={lang} selected={selected} onSelect={setSelected} />

          <Animated.View key={selected} entering={reduced ? undefined : FadeInDown.duration(260)}>
            <View className="flex-row items-center gap-2 mb-3">
              <Text className="h3 flex-1">{collection ? t(collection.name, lang) : s("historyTheme", lang)}</Text>
              <Text className="caption text-text-secondary">
                {collection ? collection.stops.length : routes.length} {s(collection ? "storiesLabel" : "walksLabel", lang)}
              </Text>
            </View>
            <View style={styles.walks}>
            {collection ? collection.stops.map(story => (
              <StoryPostcard
                key={story.id}
                story={story}
                lang={lang}
                scrollY={scrollY}
                stamped={!!stamps[story.id]}
                onPlay={() => {
                  if (narration.activeStopId !== story.id || !narration.playing) {
                    narration.playStop(story.id, narration.activeStopId === story.id && narration.progress >= 1);
                  }
                  router.push(`/stop/${story.id}`);
                }}
              />
            )) : routes.map(route => (
              <JourneyPostcard
                key={route.id}
                route={route}
                lang={lang}
                stampedIds={stampedIds}
                scrollY={scrollY}
                onMap={() => open(route)}
                onTour={(stop) => {
                  setActiveRoute(route.id);
                  if (narration.activeStopId !== stop.id) narration.playStop(stop.id);
                  router.push({ pathname: "/tour", params: { id: stop.id } });
                }}
              />
            ))}
            </View>
          </Animated.View>
        </View>
      </Animated.ScrollView>

      {showPlayer && (
        <View style={[styles.fab, { bottom: insets.bottom + tabBar.gap }]}>
          <MiniPlayer />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scroll: {
    // paddingBottom is applied at the call site: it has to include the
    // safe-area inset and room for the player when present.
  },
  body: {
    alignSelf: "center", width: "100%", maxWidth: 800,
    paddingHorizontal: 16,
    gap: 20,
  },
  logo: {
    width: 56, height: 56, borderRadius: 15,
    borderWidth: 1, borderColor: colors.neutral.onDark,
  },
  brand: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    letterSpacing: 1,
    color: colors.neutral.onDark,
  },
  walks: { gap: 18 },
  fab: {
    left: tabBar.inset,
    position: "absolute",
    right: tabBar.inset,

  },
  headerSub: {
    maxWidth: 370,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.bodySm,
    lineHeight: lineHeight.bodySm,
    color: colors.neutral.onDark,
    marginTop: 4,
  },
  assistant: {
    width: 44, height: 44, borderRadius: 22,
    alignItems: "center", justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  langPill: {
    minHeight: 44, justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  langLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.neutral.onDark,
  },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.card,
    padding: 14,
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.goldWash,
  },
  summaryTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.neutral.surface,
    marginTop: 7,
    overflow: "hidden",
  },
  summaryFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary.gold,
  },
});
