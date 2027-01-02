import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link, router, useIsFocused, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { Community } from "@/components/Community";
import { MiniPlayer } from "@/components/MiniPlayer";
import { useNarration } from "@/components/NarrationProvider";
import { NotFound } from "@/components/NotFound";
import { PanoramaFrame } from "@/components/PanoramaFrame";
import { RouteMap } from "@/components/RouteMap";
import { getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, fontFamily, radius } from "@/constants/theme";
import { getRouteOfStop, getStops, t } from "@/lib/content";
import { earthStopUrl } from "@/lib/earth";
import { panoramaUrl, tourCompleted, tourScene } from "@/lib/panorama";
import { canEarnStamp, useAppStore } from "@/store/appStore";
import type { Route, Stop } from "@/types/heritage";

export default function TourScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const route = getRouteOfStop(id);
  if (!route) return <NotFound what="stop" id={id} />;
  return <Tour key={route.id} route={route} initialId={id} />;
}

interface TourProps {
  route: Route;
  initialId: string;
}

function Tour({ route, initialId }: TourProps) {
  const stops = useMemo(() => getStops(route.id), [route.id]);
  const lang = useAppStore((state) => state.lang);
  const stamps = useAppStore((state) => state.stamps);
  const { activeStopId, finished, playing, starting, playStop, toggle } = useNarration();
  const focused = useIsFocused();
  const entered = useRef(false);
  useEffect(() => {
    if (!entered.current && focused) {
      entered.current = true;
      if (activeStopId !== initialId) playStop(initialId);
    }
  }, [activeStopId, focused, initialId, playStop]);
  const reduced = useReducedMotion();
  const [sheet, setSheet] = useState<"list" | "text" | null>(null);
  const [showMap, setMap] = useState(false);
  const [pending, setPending] = useState<Stop>();
  // The selected scene belongs to the loaded story, including when paused.
  const stop =
    pending ?? tourScene(stops, activeStopId, true)?.stop ?? stops.find((item) => item.id === initialId)!;
  const stamped = Boolean(stamps[stop.id]);
  const listened = useAppStore((state) =>
    canEarnStamp(state.listenedStopIds, state.locationMode, stop.id),
  );
  const unlocked = stamped || listened;
  const index = stops.indexOf(stop);
  const url = process.env.EXPO_OS === "web" ? panoramaUrl(stop.id) : undefined;
  const next = stops[index + 1];
  const completed = tourCompleted(stop.id, activeStopId, finished, !!pending || playing || starting);

  // Show selections immediately, but don't start a recording for every
  // intermediate stop when a visitor taps Next several times in a row.
  useEffect(() => {
    if (!pending || !focused) return;
    const timer = setTimeout(() => {
      playStop(pending.id, true);
      setPending(undefined);
    }, 220);
    return () => clearTimeout(timer);
  }, [pending, focused, playStop]);

  function visit(target: Stop) {
    setSheet(null);
    setMap(false);
    if (target.id === stop.id && !finished) return;
    if (!pending && playing && activeStopId) toggle(activeStopId);
    setPending(target);
  }

  function openQuiz() {
    if (!unlocked || pending || starting) return;
    if (playing && activeStopId) toggle(activeStopId);
    router.push({ pathname: "/check/[id]", params: { id: stop.id, from: "tour" } });
  }

  const exit = () => (router.canGoBack() ? router.back() : router.replace("/route"));
  const ink = colors.primary.indigoDeep;
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s("tourExit", lang)}
          onPress={exit}
          style={styles.icon}
        >
          <Ionicons name="arrow-back" size={18} color={ink} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s("tourList", lang)}
          style={styles.title}
          onPress={() => setSheet("list")}
        >
          <View className="flex-shrink">
            <Text className="h4" numberOfLines={1}>
              {t(route.name, lang)}
            </Text>
            <Text style={styles.count}>
              {index + 1}/{stops.length}
            </Text>
          </View>
          <Ionicons name="chevron-down" size={13} color={ink} />
        </Pressable>
        <Community key={stop.id} story={stop.id} compact />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s("tourRead", lang)}
          style={styles.icon}
          onPress={() => setSheet("text")}
        >
          <Ionicons name="reader-outline" size={16} color={ink} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            stamped
              ? `${s("tourQuiz", lang)}. ${s("alreadyStamped", lang)}`
              : unlocked
                ? s("tourQuiz", lang)
                : `${s("tourQuiz", lang)}. ${s("tourQuizLocked", lang)}`
          }
          disabled={!unlocked || !!pending || starting}
          style={styles.icon}
          onPress={openQuiz}
        >
          <Ionicons
            name={stamped ? "checkmark-circle" : unlocked ? "clipboard-outline" : "lock-closed-outline"}
            size={17}
            color={
              stamped
                ? colors.primary.gold
                : unlocked
                  ? colors.primary.indigo
                  : colors.neutral.textSecondary
            }
          />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s(showMap ? "tourReturn" : "tourMap", lang)}
          style={styles.icon}
          onPress={() => setMap(!showMap)}
        >
          <Ionicons name={showMap ? "close" : "map-outline"} size={16} color={ink} />
        </Pressable>
      </View>
      <View style={styles.stage}>
        {/* Keep the camera mounted so the next leg can animate without a tile reload. */}
        <View
          style={[StyleSheet.absoluteFill, !showMap && styles.hidden]}
          pointerEvents={showMap ? "auto" : "none"}
          aria-hidden={!showMap}
        >
          <RouteMap
            fullscreen
            hidden={!showMap}
            stops={stops}
            lang={lang}
            fix={stop.coords}
            playingStopId={stop.id}
            stampedIds={Object.keys(stamps)}
            onSelectStop={visit}
          />
        </View>
        {showMap && (
          <Link href={earthStopUrl(stop)} target="_blank" rel="noopener noreferrer" asChild>
            <Pressable className="absolute bottom-4 self-center rounded-full bg-indigo px-4 py-3">
              <Text className="body-sm text-white">{s("tourEarth", lang)} ↗</Text>
            </Pressable>
          </Link>
        )}
        {!showMap &&
          (url ? (
            <PanoramaFrame key={stop.id} title={t(stop.name, lang) + " 360°"} url={url} />
          ) : (
            <>
              <Image
                source={getStopPhoto(stop.id)}
                blurRadius={28}
                contentFit="cover"
                style={[StyleSheet.absoluteFill, { opacity: 0.48 }]}
              />
              <Image
                source={getStopPhoto(stop.id)}
                contentFit="contain"
                accessibilityLabel={t(stop.name, lang)}
                style={StyleSheet.absoluteFill}
              />
            </>
          ))}
      </View>
      <View style={styles.footer}>
        {completed && (
          <View className="flex-row gap-2 mb-2">
            <Pressable
              accessibilityRole="button"
              className="flex-1 items-center justify-center rounded-2xl bg-indigo px-2 py-3"
              onPress={openQuiz}
            >
              <Text className="h4 text-center text-white">{s("tourQuiz", lang)}</Text>
            </Pressable>
            {next && (
              <Pressable
                accessibilityRole="button"
                className="flex-1 items-center justify-center rounded-2xl bg-surface px-2 py-3"
                onPress={() => visit(next)}
              >
                <Text className="h4 text-center text-indigo">{s("nextStop", lang)}</Text>
              </Pressable>
            )}
          </View>
        )}
        <MiniPlayer
          tour={{
            id: stop.id,
            previous: index > 0 ? () => visit(stops[index - 1]) : undefined,
            next: next ? () => visit(next) : undefined,
            pending: !!pending,
          }}
        />
      </View>
      <Modal
        visible={!!sheet}
        transparent
        animationType={reduced ? "none" : "fade"}
        onRequestClose={() => setSheet(null)}
      >
        <SafeAreaView style={styles.modal}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={s("tourClose", lang)}
            style={StyleSheet.absoluteFill}
            onPress={() => setSheet(null)}
          />
          <View style={styles.sheet}>
            <View style={styles.header}>
              <Text className="h3 flex-1" numberOfLines={2}>
                {t(sheet === "list" ? route.name : stop.name, lang)}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s("tourClose", lang)}
                style={styles.icon}
                onPress={() => setSheet(null)}
              >
                <Ionicons name="close" size={18} color={ink} />
              </Pressable>
            </View>
            <ScrollView
              key={sheet}
              showsVerticalScrollIndicator={false}
              style={{ flex: 1, minHeight: 0 }}
              contentContainerStyle={{ paddingBottom: 24, paddingTop: 8 }}
            >
              {sheet === "list" ? (
                stops.map((item, i) => (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected: item === stop }}
                    onPress={() => visit(item)}
                    style={[styles.row, item === stop && styles.selected]}
                  >
                    <Text style={styles.count}>{String(i + 1).padStart(2, "0")}</Text>
                    <Text className="body-md flex-1">{t(item.name, lang)}</Text>
                    {stamps[item.id] && <Ionicons name="ribbon" size={16} color={colors.primary.gold} />}
                    {item === stop && <Ionicons name="location" size={16} color={ink} />}
                  </Pressable>
                ))
              ) : (
                <Text className="body-md text-justify pb-4">{t(stop.story, lang)}</Text>
              )}
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.neutral.background },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 4, minHeight: 48 },
  title: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    minHeight: 44,
    marginRight: 4,
  },
  count: { color: colors.primary.indigoDeep, fontFamily: fontFamily.semiBold, fontSize: 12 },
  icon: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  stage: { flex: 1, overflow: "hidden", backgroundColor: colors.neutral.textPrimary },
  hidden: { opacity: 0 },
  footer: { paddingHorizontal: 10, paddingTop: 7, paddingBottom: 16 },
  modal: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 16,
    backgroundColor: "rgba(0,0,0,0.38)",
  },
  sheet: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 700,
    height: "78%",
    maxHeight: 620,
    paddingHorizontal: 14,
    paddingTop: 8,
    overflow: "hidden",
    backgroundColor: colors.neutral.background,
    borderRadius: radius.card,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    borderRadius: radius.panel,
  },
  selected: { backgroundColor: colors.neutral.surface },
});
