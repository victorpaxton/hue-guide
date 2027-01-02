import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import { Pressable, type ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AccountAvatar } from "@/components/AccountAvatar";
import { AccountGate } from "@/components/AccountGate";
import { ActivityBoard } from "@/components/ActivityBoard";
import { HeritageFan } from "@/components/HeritageFan";
import { JourneyPostcard } from "@/components/JourneyPostcard";
import { MiniPlayer } from "@/components/MiniPlayer";
import { useNarration } from "@/components/NarrationProvider";
import { PassportIcon } from "@/components/PassportIcon";
import { PressableScale } from "@/components/PressableScale";
import { StoryPostcard } from "@/components/StoryPostcard";
import { getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, fontFamily, fontSize, radius, shadow, tabBar } from "@/constants/theme";
import { allStories, collections, routes, t } from "@/lib/content";
import { useAccount } from "@/store/accountStore";
import { useAppStore } from "@/store/appStore";
import type { Route } from "@/types/heritage";

const BAR = 64;
const FOLDED_FAN = 81;

const homePhotos = [
  { source: require("@/assets/images/atlas/home-ngo-mon.jpg"), focus: "21%" },
  { source: require("@/assets/images/atlas/home-thien-mu.jpg"), focus: "50%" },
  { source: require("@/assets/images/atlas/home-gate.jpg"), focus: "29%" },
  { source: require("@/assets/images/atlas/home-sunset.jpg"), focus: "50%" },
  { source: require("@/assets/images/atlas/home-truong-tien.jpg"), focus: "60%" },
] as const;

export default function DestinationsScreen() {
  const lang = useAppStore((state) => state.lang);
  const setLang = useAppStore((state) => state.setLang);
  const { member, checking, unavailable } = useAccount();
  const stamps = useAppStore((state) => state.stamps);
  const setActiveRoute = useAppStore((state) => state.setActiveRoute);

  const stampedIds = Object.keys(stamps);
  const totalStops = allStories.length;
  const [photo] = useState(() => homePhotos[Math.floor(Math.random() * homePhotos.length)]);
  const [selected, setSelected] = useState("history");
  const collection = collections.find((group) => group.id === selected);
  const reduced = useReducedMotion();
  const narration = useNarration();
  const showPlayer = Boolean(narration.activeStopId) && narration.progress < 1;

  const scrollY = useSharedValue(0);
  const insets = useSafeAreaInsets();

  const list = useRef<ScrollView>(null);
  const { height, width } = useWindowDimensions();
  const landscape = width > height;
  const sideBySide = landscape && width >= 680;
  const playerSpace = showPlayer ? 90 : 0;
  const bottom = insets.bottom + playerSpace;
  const spread = height < 440 ? 30 : height < 600 || showPlayer ? 46 : 76;
  const trayHeight = FOLDED_FAN + spread + (lang === "vi" && width < 360 ? 16 : 0);
  const reveal = Math.max(198, height - insets.top - BAR - trayHeight - bottom);
  const latest = allStories
    .filter((stop) => stamps[stop.id])
    .sort((a, b) => stamps[b.id].earnedAt.localeCompare(stamps[a.id].earnedAt))
    .slice(0, 3);
  const explore = (id: string) => {
    setSelected(id);
    list.current?.scrollTo({ y: reveal, animated: !reduced });
  };
  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });
  const zoom = useSharedValue(reduced ? 1 : 1.08);
  useEffect(() => {
    zoom.value = reduced ? 1 : withTiming(1, { duration: 5200 });
  }, [reduced, zoom]);
  const wallpaper = useAnimatedStyle(() => ({
    transform: [
      { translateY: reduced ? 0 : -Math.min(reveal, Math.max(0, scrollY.value)) * 0.2 },
      { scale: zoom.value },
    ],
  }));
  const shade = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.max(0, scrollY.value / reveal)),
  }));
  const preview = useAnimatedStyle(() => ({
    opacity: reduced ? 1 : Math.min(1, Math.max(0, 1.4 - (1.7 * scrollY.value) / reveal)),
  }));

  const open = (route: Route) => {
    setActiveRoute(route.id);
    router.push("/route");
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Animated.View style={[StyleSheet.absoluteFill, { bottom: Math.max(0, trayHeight - 24) }, wallpaper]}>
          <Image
            source={photo.source}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition={{ left: photo.focus, top: "42%" }}
          />
        </Animated.View>
        <LinearGradient
          colors={["rgba(24,15,8,0.68)", "transparent", "transparent", "rgba(24,15,8,0.8)"]}
          locations={[0, height < 500 ? 0.22 : 0.13, 0.48, 0.9]}
          style={StyleSheet.absoluteFill}
        />
        <Animated.View style={[StyleSheet.absoluteFill, styles.shade, shade]} />
      </View>
      <View style={{ paddingTop: insets.top }}>
        <View style={styles.bar}>
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <Image
                  source={require("@/public/icon-192.png")}
                  accessibilityLabel="Logo Hue Guide"
                  style={styles.logo}
                />
                <Text
                  numberOfLines={1}
                  style={[styles.brand, width < 360 && styles.smallBrand]}
                >
                  HUE GUIDE
                </Text>
              </View>
            </View>

            <PressableScale
              onPress={() => router.push("/settings")}
              accessibilityLabel={s("account", lang)}
              style={styles.assistant}
            >
              {member ? (
                <AccountAvatar size={30} />
              ) : (
                <Ionicons name="person-outline" size={19} color={colors.neutral.onDark} />
              )}
            </PressableScale>
            <PressableScale
              onPress={() => router.push("/assistant")}
              accessibilityLabel={s("assistantTitle", lang)}
              style={styles.assistant}
            >
              <MaterialCommunityIcons
                name="robot-happy-outline"
                size={19}
                color={colors.neutral.onDark}
              />
            </PressableScale>

            <PressableScale
              onPress={() => {
                if (narration.playing && narration.activeStopId)
                  narration.toggle(narration.activeStopId);
                setLang(lang === "vi" ? "en" : "vi");
              }}
              scaleTo={0.92}
              style={styles.assistant}
            >
              <Text style={styles.langLabel}>{lang.toUpperCase()}</Text>
            </PressableScale>
          </View>
        </View>
      </View>
      <Animated.ScrollView
        ref={list}
        style={styles.scroll}
        onScroll={onScroll}
        stickyHeaderIndices={[1]}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.opening, { height: reveal }, sideBySide && styles.wideOpening]}>
          <Animated.View style={[styles.passportWrap, preview]}>
            <Animated.View entering={reduced ? undefined : FadeInDown.duration(580)}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s("passportTitle", lang)}
                accessibilityValue={{ text: `${stampedIds.length}/${totalStops}` }}
                onPress={() => router.push("/passport")}
                style={shadow.raised}
              >
                <LinearGradient
                  colors={[colors.primary.indigo, colors.primary.indigoDeep]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.passport}
                >
                  <View style={styles.trim}>
                    <View className="flex-row items-center gap-2">
                      <PassportIcon size={20} />
                      <Text style={styles.title}>{s("heritagePassport", lang)}</Text>
                      <Ionicons name={member || checking || unavailable ? "chevron-forward" : "lock-closed-outline"} size={15} color={colors.primary.goldWash} />
                    </View>
                    {!member && (checking || unavailable) ? (
                      <Text style={[styles.count, { marginTop: 10 }]}>
                        {s(checking ? "restoringPassport" : "reloadView", lang)}
                      </Text>
                    ) : (
                      <>
                        <View className="flex-row items-center mt-2">
                          <View className="flex-1">
                            <Text style={styles.count}>
                              <Text style={styles.number}>{stampedIds.length}</Text>
                              {"/"}
                              {totalStops} {s("stamps", lang).toLowerCase()}
                            </Text>
                            {!latest.length && <Text style={styles.hint}>{s("firstSeal", lang)}</Text>}
                          </View>
                          {latest.map((stop) => (
                            <Image key={stop.id} source={getStopPhoto(stop.id)} style={styles.seal} />
                          ))}
                        </View>
                        <View style={styles.track}>
                          <View
                            style={[
                              styles.fill,
                              { width: `${(100 * stampedIds.length) / totalStops}%` },
                            ]}
                          />
                        </View>
                      </>
                    )}
                  </View>
                </LinearGradient>
              </Pressable>
            </Animated.View>
            <Pressable accessibilityRole="button" onPress={() => explore(selected)} style={styles.cue}>
              <Ionicons name="chevron-up" size={15} color={colors.neutral.onDark} />
              <Text style={styles.cueText}>{s("exploreSwipe", lang)}</Text>
            </Pressable>
          </Animated.View>
        </View>
        <HeritageFan
          lang={lang}
          selected={selected}
          onSelect={explore}
          scrollY={scrollY}
          reveal={reveal}
          spread={spread}
        />
        <View
          style={[styles.paper, { paddingBottom: bottom + 24, minHeight: height - BAR - FOLDED_FAN }]}
        >
          <View style={styles.body}>
            <Animated.View key={selected} entering={reduced ? undefined : FadeInDown.duration(260)}>
              {selected === "activities" ? (
                <AccountGate>
                  <ActivityBoard lang={lang} />
                </AccountGate>
              ) : (
                <>
                  <View className="flex-row items-center gap-2 mb-3">
                    <Text className="h3 flex-1">
                      {collection ? t(collection.name, lang) : s("historyTheme", lang)}
                    </Text>
                    <Text className="caption text-text-secondary">
                      {collection ? collection.stops.length : routes.length}{" "}
                      {s(collection ? "storiesLabel" : "walksLabel", lang)}
                    </Text>
                  </View>
                  <View
                    style={[
                      (selected === "food" || selected === "crafts") && styles.tiles,
                      selected === "arts" && styles.gallery,
                    ]}
                  >
                    {selected === "food" && (
                      <Image
                        pointerEvents="none"
                        source={require("@/assets/images/atlas/lotus.svg")}
                        style={styles.lotus}
                      />
                    )}
                    {collection
                      ? collection.stops.map((story, index) => (
                          <StoryPostcard
                            key={story.id}
                            story={story}
                            topic={selected}
                            index={index}
                            lang={lang}
                            scrollY={scrollY}
                            stamped={!!stamps[story.id]}
                            onPlay={() => {
                              if (
                                !checking &&
                                (narration.activeStopId !== story.id || !narration.playing)
                              ) {
                                narration.playStop(
                                  story.id,
                                  narration.activeStopId === story.id && narration.progress >= 1,
                                );
                              }
                              router.push(`/stop/${story.id}`);
                            }}
                          />
                        ))
                      : routes.map((route, index) => (
                          <JourneyPostcard
                            key={route.id}
                            route={route}
                            index={index}
                            totalRoutes={routes.length}
                            lang={lang}
                            stampedIds={stampedIds}
                            scrollY={scrollY}
                            onMap={() => open(route)}
                            onTour={(stop) => {
                              setActiveRoute(route.id);
                              if (!checking && narration.activeStopId !== stop.id)
                                narration.playStop(stop.id);
                              router.push({ pathname: "/tour", params: { id: stop.id } });
                            }}
                          />
                        ))}
                  </View>
                </>
              )}
            </Animated.View>
          </View>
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
    backgroundColor: colors.primary.indigoDeep,
  },
  shade: { backgroundColor: colors.primary.indigoDeep },
  bar: {
    height: BAR,
    width: "100%",
    maxWidth: 800,
    alignSelf: "center",
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  opening: { justifyContent: "flex-end" },
  wideOpening: { width: "50%", alignSelf: "flex-end" },
  passportWrap: { width: "100%", maxWidth: 490, alignSelf: "center", paddingHorizontal: 18 },
  passport: { padding: 6, borderRadius: radius.card },
  trim: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: radius.panel,
    borderColor: colors.primary.gold,
    borderWidth: 1,
  },
  title: { flex: 1, fontFamily: fontFamily.semiBold, fontSize: 16, color: colors.primary.goldWash },
  count: { fontFamily: fontFamily.medium, fontSize: 15, color: colors.primary.goldWash },
  number: { fontFamily: fontFamily.bold, fontSize: 30, color: colors.neutral.onDark },
  hint: { fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 18, color: colors.primary.goldWash },
  seal: {
    width: 42,
    height: 42,
    marginLeft: -10,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: colors.primary.goldWash,
  },
  track: { height: 4, marginTop: 10, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.24)" },
  fill: { height: 4, borderRadius: 2, backgroundColor: colors.primary.goldWash },
  cue: { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 },
  cueText: { fontSize: 13, fontFamily: fontFamily.semiBold, color: colors.neutral.onDark },
  paper: { backgroundColor: colors.neutral.background, paddingTop: 9 },
  body: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 800,
    paddingHorizontal: 16,
    gap: 20,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.neutral.onDark,
  },
  smallBrand: { fontSize: 13, letterSpacing: 0 },
  brand: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    letterSpacing: 1,
    color: colors.neutral.onDark,
  },
  // Folding the fan changes the content height. Browser scroll anchoring would
  // compensate for that change by scrolling back up and reopening the fan.
  scroll: { flex: 1, ...(process.env.EXPO_OS === "web" && { overflowAnchor: "none" }) },
  gallery: { borderRadius: radius.hero, overflow: "hidden", backgroundColor: colors.primary.indigoDeep },
  lotus: { width: 156, height: 183, opacity: 0.18, position: "absolute", right: -32, bottom: 70 },
  tiles: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-start" },
  fab: {
    left: tabBar.inset,
    position: "absolute",
    right: tabBar.inset,
  },
  assistant: {
    margin: 4,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  langLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.neutral.onDark,
  },
});
