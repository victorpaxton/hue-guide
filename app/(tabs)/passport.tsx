import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
  FadeIn, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PressableScale } from "@/components/PressableScale";
import { TopicSelector } from "@/components/TopicSelector";
import { getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, fontFamily, radius, shadow, tabScreenPadding } from "@/constants/theme";
import { allStories, collections, getCollection, getRouteOfStop, routes, t } from "@/lib/content";
import { passportPhotoUri } from "@/lib/photos";
import { useAppStore } from "@/store/appStore";
import type { GuideStory, Lang } from "@/types/heritage";

function earnedDate(isoDate: string, lang: Lang): string {
  return new Date(isoDate).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB", {
    day: "numeric", month: "short",
  });
}

interface SouvenirProps {
  file: string;
}

function Souvenir({ file }: SouvenirProps) {
  const [uri, setUri] = useState<string>();
  useEffect(() => {
    let current = true;
    passportPhotoUri(file).then(value => {
      if (current) setUri(value);
    }).catch(() => {
      // Keep the landmark visible if the browser has cleared its photo store.
    });
    return () => { current = false; };
  }, [file]);
  return uri ? <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null;
}

function CoverShine() {
  const offset = useSharedValue(-140);
  useEffect(() => {
    offset.value = withTiming(740, { duration: 1800 });
  }, [offset]);
  const shine = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }, { rotate: "20deg" }],
  }));
  return (
    <Animated.View pointerEvents="none" style={[styles.shine, shine]}>
      <LinearGradient colors={["transparent", colors.primary.goldWash, "transparent"]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
    </Animated.View>
  );
}

export default function PassportScreen() {
  const stamps = useAppStore(state => state.stamps);
  const earned = allStories.filter(stop => stamps[stop.id]).sort((a, b) =>
    stamps[b.id].earnedAt.localeCompare(stamps[a.id].earnedAt));
  // A new stamp opens its own page; updating a souvenir keeps the current page.
  return <PassportBook key={earned[0]?.id} earned={earned} />;
}

interface PassportBookProps {
  earned: GuideStory[];
}

function PassportBook({ earned }: PassportBookProps) {
  const lang = useAppStore(state => state.lang);
  const stamps = useAppStore(state => state.stamps);
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const newest = earned[0]?.id ?? "";
  const memories = earned.filter(stop => stamps[stop.id].photoFile);
  const [topic, setTopic] = useState(() => getCollection(newest)?.id ?? "history");
  const [page, setPage] = useState(() => {
    const route = getRouteOfStop(newest);
    return Math.max(0, routes.findIndex(item => item.id === route?.id));
  });
  const [width, setWidth] = useState(0);
  const pager = useRef<ScrollView>(null);
  const collection = collections.find(group => group.id === topic);
  const pages = collection ? [collection] : routes;
  const group = pages[page] ?? pages[0];
  const count = (stories: GuideStory[]) => stories.filter(stop => stamps[stop.id]).length;
  const progress = Object.fromEntries(collections.map(item => [item.id, `${count(item.stops)}/${item.stops.length}`]));
  const historical = routes.flatMap(route => route.stops);
  progress.history = `${count(historical)}/${historical.length}`;
  const complete = count(group.stops) === group.stops.length;

  const turn = (index: number) => {
    if (index < 0 || index >= pages.length) return;
    pager.current?.scrollTo({ x: width * index, animated: !reduced });
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{
        paddingTop: insets.top, paddingBottom: insets.bottom + tabScreenPadding + 24,
      }}>
        <View style={styles.book}>
          <View className="flex-row items-center justify-between">
            <Pressable accessibilityRole="button" className="flex-row items-center gap-1 py-3"
              onPress={() => router.canGoBack() ? router.back() : router.replace("/")}>
              <Ionicons name="chevron-back" size={18} color={colors.primary.indigo} />
              <Text className="body-sm text-indigo">{s("destinations", lang)}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={s("assistantTitle", lang)}
              style={styles.nav} onPress={() => router.push("/assistant")}>
              <MaterialCommunityIcons name="robot-happy-outline" size={24} color={colors.primary.indigo} />
            </Pressable>
          </View>
          <LinearGradient colors={[colors.primary.indigo, colors.primary.indigoDeep]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.cover, shadow.raised]}>
            <View style={styles.trim}>
              <View className="flex-row items-center gap-3">
                <Image source={require("@/public/icon-192.png")} style={styles.logo} />
                <View className="flex-1">
                  <Text style={styles.brand}>HUE GUIDE</Text>
                  <Text className="h2 text-white">{s("heritagePassport", lang)}</Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3 mt-3">
                <View style={styles.track}>
                  <View style={[styles.fill, { width: `${100 * earned.length / allStories.length}%` }]} />
                </View>
                <Text style={styles.total}>{earned.length}/{allStories.length} {s("stamps", lang).toLowerCase()}</Text>
              </View>
            </View>
            {!reduced && <CoverShine />}
          </LinearGradient>
          <View className="my-4">
            <TopicSelector lang={lang} selected={topic} progress={progress} onSelect={id => {
              if (id === topic) return;
              setPage(0);
              setTopic(id);
            }} />
          </View>
          <Animated.View key={topic} entering={reduced ? undefined : FadeIn.duration(220)} style={[styles.paper, shadow.card]}>
            <View className="flex-row items-center px-1">
              {!collection && <Pressable accessibilityRole="button" accessibilityLabel={s("previousPage", lang)}
                disabled={page === 0} onPress={() => turn(page - 1)} style={styles.nav}>
                <Ionicons name="chevron-back" size={22} color={page ? colors.primary.indigo : colors.neutral.border} />
              </Pressable>}
              <View className="flex-1 items-center py-2">
                <Text className="h4 text-center">{t(group.name, lang)}</Text>
                <Text className="caption text-text-secondary">{count(group.stops)}/{group.stops.length} {s("stamps", lang).toLowerCase()}</Text>
              </View>
              {!collection && <Pressable accessibilityRole="button" accessibilityLabel={s("nextPage", lang)}
                disabled={page === pages.length - 1} onPress={() => turn(page + 1)} style={styles.nav}>
                <Ionicons name="chevron-forward" size={22} color={page === pages.length - 1 ? colors.neutral.border : colors.primary.indigo} />
              </Pressable>}
            </View>
            {!collection && <View className="flex-row justify-center gap-1.5 mb-3">
              {pages.map((item, i) => <View key={item.id} style={[styles.dot, i === page && styles.activeDot]} />)}
            </View>}
            <View onLayout={event => setWidth(event.nativeEvent.layout.width)}>
              {width > 0 && <ScrollView horizontal pagingEnabled ref={pager} key={width}
                showsHorizontalScrollIndicator={false} scrollEventThrottle={32}
                onContentSizeChange={() => pager.current?.scrollTo({ x: page * width, animated: false })}
                onScroll={event => {
                  const index = Math.round(event.nativeEvent.contentOffset.x / width);
                  if (index >= 0 && index < pages.length) setPage(index);
                }}>
                {pages.map(item => (
                  <View key={item.id} style={[styles.grid, { width }]} accessibilityElementsHidden={item.id !== group.id}
                    importantForAccessibility={item.id === group.id ? "auto" : "no-hide-descendants"}>
                    {item.stops.map(stop => {
                      const stamp = stamps[stop.id];
                      return (
                        <View key={stop.id} style={styles.cell}>
                          <PressableScale accessibilityLabel={t(stop.name, lang)}
                            onPress={() => router.push(stamp ? `/photo/${stop.id}` : `/stop/${stop.id}`)}
                            style={styles.slot}>
                            <View style={[styles.ring, stamp && styles.earned]}>
                              <View style={styles.portrait}>
                                <Image source={getStopPhoto(stop.id)} contentFit="cover"
                                  style={[StyleSheet.absoluteFill, !stamp && styles.muted]} />
                                {stamp?.photoFile && <Souvenir key={stamp.photoFile} file={stamp.photoFile} />}
                              </View>
                              <View style={styles.badge}>
                                <Ionicons name={stamp ? "ribbon" : "lock-closed"} size={14}
                                  color={stamp ? colors.primary.gold : colors.neutral.textSecondary} />
                              </View>
                            </View>
                            <Text style={styles.name} numberOfLines={2}>{t(stop.name, lang)}</Text>
                            {stamp && <Text style={styles.date}>{earnedDate(stamp.earnedAt, lang)}</Text>}
                          </PressableScale>
                        </View>
                      );
                    })}
                  </View>
                ))}
              </ScrollView>}
            </View>
            {(complete || !earned.length) && (
              <Text className="body-sm text-center text-text-secondary px-4 pb-4">
                {s(complete ? collection ? "collectionComplete" : "routeComplete" : "passportEmpty", lang)}
              </Text>
            )}
          </Animated.View>
          {!!memories.length && <View className="mt-5 gap-2">
            <Text className="h3">{s("memories", lang)}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {memories.map(stop => {
                const file = stamps[stop.id].photoFile!;
                return <PressableScale key={stop.id} onPress={() => router.push(`/photo/${stop.id}`)}
                  accessibilityLabel={`${s("memories", lang)} · ${t(stop.name, lang)}`} style={styles.memory}>
                  <Image source={getStopPhoto(stop.id)} style={StyleSheet.absoluteFill} contentFit="cover" />
                  <Souvenir key={file} file={file} />
                </PressableScale>;
              })}
            </ScrollView>
          </View>}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.neutral.background },
  book: { width: "100%", maxWidth: 660, alignSelf: "center", paddingHorizontal: 16 },
  nav: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  cover: { borderRadius: radius.card, padding: 7, overflow: "hidden" },
  trim: { borderColor: colors.primary.gold, borderWidth: 1, padding: 14, borderRadius: radius.panel },
  logo: { width: 56, height: 56, borderRadius: 28 },
  brand: { fontFamily: fontFamily.bold, fontSize: 11, letterSpacing: 3, color: colors.primary.goldWash },
  total: { fontFamily: fontFamily.semiBold, fontSize: 12, color: colors.primary.goldWash },
  track: { height: 5, flex: 1, backgroundColor: colors.primary.indigoDeep, borderRadius: 4 },
  fill: { height: 5, backgroundColor: colors.primary.goldWash, borderRadius: 4 },
  shine: { position: "absolute", top: -55, bottom: -55, width: 100, opacity: 0.12 },
  paper: { backgroundColor: colors.neutral.card, paddingTop: 5, borderRadius: radius.card, overflow: "hidden" },
  dot: { height: 6, width: 6, borderRadius: 3, backgroundColor: colors.neutral.border },
  activeDot: { width: 18, backgroundColor: colors.primary.indigo },
  grid: { flexDirection: "row", flexWrap: "wrap", alignContent: "flex-start", paddingVertical: 8 },
  cell: { width: "33.333%", paddingHorizontal: 3, marginBottom: 16 },
  slot: { alignItems: "center", gap: 5 },
  ring: { borderRadius: 46, padding: 3, borderWidth: 2, borderStyle: "dashed", borderColor: colors.map.stoneEdge },
  earned: { borderStyle: "solid", borderColor: colors.primary.gold, backgroundColor: colors.primary.goldWash },
  portrait: { width: 68, height: 68, borderRadius: 34, overflow: "hidden", backgroundColor: colors.neutral.surface },
  muted: { opacity: 0.46 },
  badge: { position: "absolute", bottom: -2, right: -1, borderRadius: 16, padding: 5, backgroundColor: colors.neutral.background },
  name: { fontFamily: fontFamily.semiBold, fontSize: 12, lineHeight: 17, color: colors.neutral.textPrimary, textAlign: "center" },
  date: { fontFamily: fontFamily.medium, fontSize: 11, color: colors.primary.indigoDeep },
  memory: { width: 126, height: 100, marginRight: 10, borderRadius: radius.panel, overflow: "hidden" },
});
