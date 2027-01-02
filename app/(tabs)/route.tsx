import { Ionicons } from "@expo/vector-icons";
import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import { router, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GradientHeader } from "@/components/GradientHeader";
import { NotFound } from "@/components/NotFound";
import { useNarration } from "@/components/NarrationProvider";
import { PressableScale } from "@/components/PressableScale";
import { RouteMap } from "@/components/RouteMap";
import { SofaControls } from "@/components/SofaControls";
import { StopCard } from "@/components/StopCard";
import { getRoutePhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import {
  colors,
  fontFamily,
  fontSize,
  letterSpacing,
  lineHeight,
  radius,
  shadow,
  tabScreenPadding,
} from "@/constants/theme";
import { useProximity } from "@/hooks/useProximity";
import { getRoute, getStops, routeProgress, routes, t } from "@/lib/content";
import { formatDistance } from "@/lib/geo";
import { useAccount } from "@/store/accountStore";
import { useAppStore } from "@/store/appStore";
import type { Stop } from "@/types/heritage";

const KEEP_AWAKE_TAG = "route-walk";

/** How far the status card rides up over the header's bottom edge. */
const STATUS_OVERLAP = 30;

export default function RouteScreen() {
  const lang = useAppStore((state) => state.lang);
  const setLang = useAppStore((state) => state.setLang);
  const guest = useAccount(state => !state.member);
  const setLocationMode = useAppStore(state => state.setLocationMode);
  const locationMode = useAppStore((state) => state.locationMode);
  const stamps = useAppStore((state) => state.stamps);
  const listenedStopIds = useAppStore((state) => state.listenedStopIds);
  const activeRouteId = useAppStore((state) => state.activeRouteId);
  const narration = useNarration();
  const insets = useSafeAreaInsets();
  /**
   * Whether a pushed screen — a stop, a check, the guide, the settings — is
   * covering this one. Arrivals keep firing underneath, and starting a story
   * behind whatever the visitor is reading is what this defers.
   *
   * Deliberately *not* `useIsFocused`, which was the previous test and is also
   * false on the passport tab. Walking with the passport open is ordinary, and
   * it silently held every arrival until the visitor happened to switch back —
   * dropping all but the last, and that one too if they had left its radius.
   * The tabs are the walk; only the stack on top of them is an interruption.
   */
  const segments = useSegments();
  const overlaid = segments[0] !== "(tabs)";

  // A destination can be removed between releases while its id is still the
  // persisted one, so a stale id has to fall back rather than strand the
  // visitor on a "not found" screen with no way to pick something else.
  const routeId =
    activeRouteId && getRoute(activeRouteId) ? activeRouteId : routes[0].id;

  /**
   * A stop reached while an earlier story was still talking. Held rather than
   * acted on, and released when that story finishes.
   *
   * A ref, not state: nothing renders it. Holding it in state meant clearing it
   * with a setState inside the effect below, which React Compiler flags as a
   * cascading render — correctly, since the write only resets a queue and
   * changes nothing on screen. The effect already re-runs on every position fix
   * and every playback transition, so a ref is released just as promptly.
   */
  const pendingStopId = useRef<string | null>(null);

  // Destructured rather than used through `narration`: the context object is
  // rebuilt on every progress tick, and depending on it would re-run the
  // release effect below several times a second for no reason.
  const { playStop } = narration;

  const onArrive = useCallback(
    (stop: Stop) => {
      // Walking back past somewhere already heard should not cut off whatever
      // is playing now. The story is told once; the route is not a loop.
      if (listenedStopIds.includes(stop.id)) return;

      /**
       * Something is already open over this screen — the previous stop, its
       * check, the settings. Starting a story underneath would narrate one
       * place while the visitor is reading about another, so it waits.
       */
      if (overlaid) {
        pendingStopId.current = stop.id;
        return;
      }

      /**
       * The stops are closer together than the stories are long.
       *
       * Đại Nội's tightest pair is about 51 m apart — under a minute's walk —
       * against narration that runs two and a half to three minutes, so
       * reaching the next stop mid-story is the normal case on a real walk,
       * not an edge case. Sofa mode just reaches it sooner.
       *
       * Acting immediately would cut the current story off mid-sentence, so
       * the arrival is held until the story that blocked it has been heard
       * out. Each stop gets told in full, in the order they were walked.
       */
      if (narration.playing && narration.activeStopId && narration.activeStopId !== stop.id) {
        pendingStopId.current = stop.id;
        return;
      }

      playStop(stop.id);
    },
    [listenedStopIds, narration, playStop, overlaid]
  );

  const { permissionDenied, proximities, nearest, onSite, fix, sofa } = useProximity(
    routeId,
    locationMode,
    onArrive
  );

  const [mapOpen, setMapOpen] = useState(true);

  /**
   * Release a held arrival once the story that blocked it has been heard out.
   *
   * Waits on `playing` rather than on the 90% "listened" mark, which would clip
   * the last words off — and which a paused story never reaches at all, so the
   * held arrival used to sit there for the rest of the walk. If the visitor has
   * walked on in the meantime the held stop is dropped rather than dragging
   * them back to somewhere they have already left.
   */
  useEffect(() => {
    const queued = pendingStopId.current;
    if (!queued || overlaid) return;
    if (narration.playing || narration.starting) return;

    const held = proximities.find((p) => p.stop.id === queued);
    pendingStopId.current = null;

    if (!held || held.distanceM > held.stop.triggerRadiusM) return;
    if (listenedStopIds.includes(held.stop.id)) return;

    playStop(held.stop.id);
  }, [overlaid, narration.playing, narration.starting, listenedStopIds, proximities, playStop]);

  /**
   * Whether the simulated walker should be standing still.
   *
   * A screen is open over the route — a story, a check, the settings — or the
   * story for the stop just reached has not been heard out. A real visitor
   * stands and listens; a simulated one used to carry on to the next three
   * stops while the first was still talking, which is neither realistic nor
   * testable.
   *
   * Testing `playing` covers the whole story including its last seconds:
   * `listenedStopIds` is set at 90%, so releasing on that would set the walker
   * off while the ending was still audible. `starting` covers the other end —
   * the gap between asking for a story and hearing it begin, during which
   * `playing` is still false and the walker would otherwise creep forward.
   *
   * What is deliberately *not* here any more is "the active stop has not been
   * listened to". A story the visitor paused never reaches the 90% mark, so
   * that clause stayed true for good: the walker stopped, said it was waiting,
   * and ignored the play button, because `setHeld` outranks the visitor's
   * intent by design. Pausing is a decision to stop listening, not a reason to
   * stand still forever.
   */
  const holdWalk = overlaid || narration.playing || narration.starting;

  /**
   * Stated every render rather than detected as a change.
   *
   * `setHeld` is idempotent and leaves the visitor's play/pause intent alone,
   * so there is nothing here to get out of step — which the previous
   * edge-triggered version managed to do whenever a transition was missed.
   */
  useEffect(() => {
    sofa?.setHeld(holdWalk);
  }, [sofa, holdWalk]);

  /**
   * Hold the screen on during a real walk.
   *
   * Expo Go has no background execution: the moment iOS locks the screen the
   * JS is suspended, location updates stop and no arrival ever fires. Until
   * there is a dev build with real geofencing, staying awake is the difference
   * between the app working on a walk and appearing broken.
   */
  useEffect(() => {
    if (locationMode !== "real") return;
    activateKeepAwakeAsync(KEEP_AWAKE_TAG);
    return () => {
      deactivateKeepAwake(KEEP_AWAKE_TAG);
    };
  }, [locationMode]);

  const route = getRoute(routeId);
  const stops = useMemo(() => getStops(routeId), [routeId]);

  // Stamps are stored flat across every destination, so the count shown here
  // has to be narrowed to this route's stops rather than the whole passport.
  const stampedIds = Object.keys(stamps);
  const { earned } = routeProgress(routeId, stampedIds);

  if (!route) return <NotFound what="destination" id={routeId} />;

  // On a real walk the fix's accuracy is the difference between an arrival that
  // fires and one that never does: a ±40 m fix cannot reliably land inside a
  // 35 m radius. Showing it turns "the app is broken" into "the sky is narrow
  // here", which is the only way to tell those apart on site.
  const accuracy =
    locationMode === "real" && fix?.accuracyM ? `±${Math.round(fix.accuracyM)} m` : "";

  // A deep link straight to /route has no history to pop, which would leave the
  // visitor with a back button that does nothing.
  const backToDestinations = () =>
    router.canGoBack() ? router.back() : router.replace("/");

  const openStop = (stop: Stop) => router.push(`/stop/${stop.id}`);

  const arriveManually = (stop: Stop) => {
    playStop(stop.id);
    router.push(`/stop/${stop.id}`);
  };

  /**
   * The status card.
   *
   * This is the one thing worth reading while walking, so it gets a card of its
   * own rather than a line of grey caption text. A paused simulated walk has no
   * position yet, and saying "locating" about it would be a lie — nothing is
   * being located until the visitor presses play.
   */
  const status = permissionDenied
    ? { tone: "error" as const, icon: "location-outline" as const, title: s("locationDenied", lang), detail: "" }
    : fix && nearest
      ? {
          tone: "live" as const,
          icon: "navigate" as const,
          title: t(nearest.stop.name, lang),
          detail: [formatDistance(nearest.distanceM), accuracy].filter(Boolean).join(" · "),
        }
      : {
          tone: "idle" as const,
          icon: "locate-outline" as const,
          title: sofa ? s("sofaIdle", lang) : s("locating", lang),
          detail: "",
        };

  return (
    <View style={styles.safe}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + tabScreenPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <GradientHeader overlap={STATUS_OVERLAP} source={getRoutePhoto(routeId)}>
          <View className="flex-row items-center justify-between gap-3">
            <PressableScale
              onPress={backToDestinations}
              scaleTo={0.94}
              hitSlop={8}
              style={styles.backPill}
            >
              <Ionicons name="chevron-back" size={13} color={colors.neutral.onDark} />
              <Text style={styles.backLabel}>{s("destinations", lang)}</Text>
            </PressableScale>

            <View className="flex-row gap-2">
              <PressableScale
                onPress={() => setLang(lang === "vi" ? "en" : "vi")}
                scaleTo={0.92}
                style={styles.iconPill}
              >
                <Text style={styles.langLabel}>{lang.toUpperCase()}</Text>
              </PressableScale>

              <PressableScale
                onPress={() => router.push("/settings")}
                scaleTo={0.92}
                style={styles.iconPill}
              >
                <Ionicons name="settings-outline" size={14} color={colors.neutral.onDark} />
              </PressableScale>
            </View>
          </View>

          <View className="mt-4">
            <Text style={styles.routeTitle}>{t(route.name, lang)}</Text>

            <View className="flex-row items-center gap-3 mt-3">
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${stops.length ? (earned / stops.length) * 100 : 0}%` },
                  ]}
                />
              </View>
              <Text style={styles.progressLabel}>
                {earned}/{stops.length}
              </Text>
            </View>
          </View>
        </GradientHeader>

        <View style={[styles.body, { marginTop: -STATUS_OVERLAP }]}>
        <View className="flex-row items-center gap-3">
          <View
            style={[
              styles.status,
              shadow.card,
              status.tone === "live" && styles.statusLive,
              status.tone === "error" && styles.statusError,
            ]}
          >
            <Ionicons
              name={status.icon}
              size={14}
              color={
                status.tone === "live"
                  ? colors.primary.indigo
                  : status.tone === "error"
                    ? colors.semantic.error
                    : colors.neutral.textSecondary
              }
            />
            <View className="flex-1">
              {status.tone === "live" && (
                <Text style={styles.statusOverline}>{s("nextStop", lang)}</Text>
              )}
              <Text style={styles.statusTitle} numberOfLines={1}>
                {status.title}
              </Text>
            </View>
            {status.detail ? <Text style={styles.statusDetail}>{status.detail}</Text> : null}
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setMapOpen(!mapOpen)}
            style={[styles.mapToggle, mapOpen && styles.mapToggleOn]}
          >
            <Ionicons
              name={mapOpen ? "map" : "map-outline"}
              size={16}
              color={mapOpen ? colors.neutral.onDark : colors.neutral.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {mapOpen && (
          <View style={shadow.card}>
            <RouteMap
              key={routeId}
              stops={stops}
              lang={lang}
              fix={fix}
              nearestStopId={onSite ? nearest?.stop.id : undefined}
              playingStopId={narration.playing ? narration.activeStopId ?? undefined : undefined}
              stampedIds={stampedIds}
              onSelectStop={openStop}
            />
          </View>
        )}

        {guest && (
          <View className="flex-row items-center gap-2">
            {(["sofa", "real"] as const).map(mode => (
              <TouchableOpacity
                key={mode}
                accessibilityRole="button"
                accessibilityState={{ selected: locationMode === mode }}
                onPress={() => setLocationMode(mode)}
                style={{ flex: 1, minHeight: 44, alignItems: "center", justifyContent: "center",
                  borderBottomWidth: 2, borderColor: locationMode === mode ? colors.primary.indigo : colors.neutral.border }}
              >
                <Text className={locationMode === mode ? "body-sm text-indigo" : "body-sm"}>
                  {s(mode === "real" ? "realGps" : "sofaMode", lang)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {sofa && <SofaControls walk={sofa} stops={stops} lang={lang} />}

        <View className="gap-3">
          {stops.map((stop) => (
            <StopCard
              key={stop.id}
              stop={stop}
              index={stop.order - 1}
              lang={lang}
              distanceM={proximities.find((p) => p.stop.id === stop.id)?.distanceM}
              isNearest={onSite && nearest?.stop.id === stop.id}
              guest={guest}
              isListened={listenedStopIds.includes(stop.id)}
              isStamped={Boolean(stamps[stop.id])}
              onPress={() => openStop(stop)}
              onImHere={() => arriveManually(stop)}
              onEarnStamp={() => router.push(`/check/${stop.id}`)}
            />
          ))}
        </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scroll: {
    // paddingBottom is applied at the call site: it has to include the
    // safe-area inset to clear the floating bar and the mini player.
  },
  body: {
    paddingHorizontal: 16,
    gap: 16,
  },
  // On the gradient now, so the pills are translucent white. An indigo pill on
  // an indigo header would disappear into it.
  backPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: radius.pill,
    paddingLeft: 10,
    paddingRight: 15,
    paddingVertical: 9,
  },
  backLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    color: colors.neutral.onDark,
  },
  iconPill: {
    minWidth: 40,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: radius.pill,
    paddingHorizontal: 12,
  },
  langLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
    color: colors.neutral.onDark,
  },
  routeTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    letterSpacing: letterSpacing.display,
    color: colors.neutral.onDark,
  },
  progressTrack: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.22)",
    overflow: "hidden",
  },
  progressFill: {
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primary.gold,
  },
  progressLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: colors.neutral.onDark,
  },
  status: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.panel,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  statusLive: {
    backgroundColor: colors.primary.indigoWash,
  },
  statusError: {
    backgroundColor: colors.semantic.errorWash,
  },
  statusOverline: {
    fontFamily: fontFamily.semiBold,
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: colors.neutral.textSecondary,
  },
  statusTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 14,
    color: colors.neutral.textPrimary,
  },
  statusDetail: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: colors.primary.indigo,
  },
  mapToggle: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.card,
    borderRadius: radius.panel,
    ...shadow.card,
  },
  mapToggleOn: {
    backgroundColor: colors.primary.indigo,
  },
});
