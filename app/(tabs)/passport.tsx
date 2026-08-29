import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GradientHeader } from "@/components/GradientHeader";
import { PressableScale } from "@/components/PressableScale";

import { getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import {
  colors,
  fontFamily,
  fontSize,
  letterSpacing,
  lineHeight,
  motion,
  radius,
  shadow,
  tabScreenPadding,
} from "@/constants/theme";
import { getStops, routeProgress, routes, t } from "@/lib/content";
import { passportPhotoUri } from "@/lib/photos";
import { useAppStore } from "@/store/appStore";
import type { Lang } from "@/types/heritage";

/** Must match `content.padding` and `grid.gap` below — the tile size is derived. */
const SCREEN_PADDING = 16;
const GRID_GAP = 12;

function earnedDate(isoDate: string, lang: Lang): string {
  return new Date(isoDate).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB", {
    day: "numeric",
    month: "short",
  });
}

export default function PassportScreen() {
  const lang = useAppStore((state) => state.lang);
  const stamps = useAppStore((state) => state.stamps);
  const failedStopIds = useAppStore((state) => state.failedStopIds);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  /**
   * The tile size, measured rather than derived from `aspectRatio`.
   *
   * Every child of a tile is absolutely positioned, so a tile has no intrinsic
   * height. In a wrapping row that makes the line's cross-size zero, and the
   * default `alignItems: "stretch"` then flattens each tile to its border —
   * `aspectRatio` does not win that argument. An explicit square is immune.
   */
  const tile = Math.floor((width - SCREEN_PADDING * 2 - GRID_GAP) / 2);

  const stampedIds = Object.keys(stamps);
  const earned = stampedIds.length;
  const total = routes.reduce((sum, route) => sum + route.stops.length, 0);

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
        <GradientHeader>
          {/* Both tabs sit behind a chosen destination, so both need the way
              back out to the list — even though the passport itself spans them. */}
          <PressableScale
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
            scaleTo={0.94}
            hitSlop={8}
            style={styles.backPill}
          >
            <Ionicons name="chevron-back" size={15} color={colors.neutral.onDark} />
            <Text style={styles.backLabel}>{s("destinations", lang)}</Text>
          </PressableScale>

          <View className="mt-4">
            <Text style={styles.headerTitle}>{s("passportTitle", lang)}</Text>

            <View className="flex-row items-center gap-3 mt-3">
              <View style={styles.track}>
                <View
                  style={[styles.fill, { width: `${total ? (earned / total) * 100 : 0}%` }]}
                />
              </View>
              <Text style={styles.trackLabel}>
                {earned}/{total}
              </Text>
            </View>
          </View>
        </GradientHeader>

        <View style={styles.body}>
        {earned === 0 && (
          <View style={styles.empty}>
            <Ionicons name="ribbon-outline" size={22} color={colors.neutral.textSecondary} />
            <Text className="body-sm text-text-secondary flex-1">
              {s("passportEmpty", lang)}
            </Text>
          </View>
        )}

        {routes.map((route) => {
          const progress = routeProgress(route.id, stampedIds);
          const complete = progress.earned === progress.total;

          return (
            <View key={route.id} className="gap-3">
              <View className="flex-row items-center gap-2">
                <Text className="h3 flex-1">{t(route.name, lang)}</Text>
                <View style={[styles.countChip, complete && styles.countChipDone]}>
                  <Text style={[styles.countLabel, complete && styles.countLabelDone]}>
                    {progress.earned}/{progress.total}
                  </Text>
                </View>
              </View>

              {complete && (
                <View style={styles.complete}>
                  <Ionicons name="trophy" size={20} color={colors.primary.gold} />
                  <Text className="body-sm flex-1">{s("routeComplete", lang)}</Text>
                </View>
              )}

              <View style={styles.grid}>
                {getStops(route.id).map((stop) => {
                  const stamp = stamps[stop.id];
                  // A missed stamp is not a pending one. There is one attempt
                  // per stop, so saying "not earned yet" about a spent one
                  // would be a lie.
                  const missed = !stamp && failedStopIds.includes(stop.id);
                  // Falls back on its own: a souvenir saved by an older build
                  // lived in the cache directory and may be gone, in which case
                  // the stop's own photograph shows through rather than a
                  // broken tile.
                  const souvenir = passportPhotoUri(stamp?.photoFile);
                  const place = getStopPhoto(stop.id);

                  return (
                    <Animated.View
                      key={stop.id}
                      entering={FadeInDown.delay(stop.order * motion.stagger).duration(
                        motion.duration.base
                      )}
                    >
                    <PressableScale
                      onPress={() => router.push(stamp ? `/photo/${stop.id}` : `/stop/${stop.id}`)}
                      scaleTo={0.96}
                      style={[
                        styles.slot,
                        { width: tile, height: tile },
                        stamp && styles.slotEarned,
                        stamp && shadow.card,
                      ]}
                    >
                      {/* The place itself backs every slot, but stays a ghost
                          until the stop is earned — the grid has to read as a
                          stamp book, and a full-strength photo on an empty slot
                          would make earning one look like it changed nothing. */}
                      {place !== undefined && (
                        <Image
                          source={place}
                          style={[styles.photo, !stamp && styles.photoLocked]}
                          contentFit="cover"
                        />
                      )}

                      {souvenir !== undefined && (
                        <Image source={{ uri: souvenir }} style={styles.photo} contentFit="cover" />
                      )}

                      {stamp ? (
                        <View style={styles.badge}>
                          <Ionicons name="ribbon" size={16} color={colors.primary.gold} />
                        </View>
                      ) : (
                        <View style={styles.lockIcon}>
                          <Ionicons
                            name={missed ? "close-circle" : "lock-closed"}
                            size={missed ? 17 : 15}
                            color={
                              missed ? colors.semantic.error : colors.neutral.textSecondary
                            }
                          />
                        </View>
                      )}

                      <View style={[styles.caption, stamp && styles.captionEarned]}>
                        <Text
                          style={[styles.captionName, stamp && styles.captionOnDark]}
                          numberOfLines={2}
                        >
                          {t(stop.name, lang)}
                        </Text>
                        <Text
                          style={[styles.captionMeta, stamp && styles.captionMetaOnDark]}
                          numberOfLines={1}
                        >
                          {stamp
                            ? `${s("earnedOn", lang)} ${earnedDate(stamp.earnedAt, lang)}`
                            : missed
                              ? s("stampMissed", lang)
                              : s("notEarnedYet", lang)}
                        </Text>
                      </View>
                    </PressableScale>
                    </Animated.View>
                  );
                })}
              </View>
            </View>
          );
        })}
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
  body: {
    paddingHorizontal: SCREEN_PADDING,
    gap: 20,
  },
  headerTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    letterSpacing: letterSpacing.display,
    color: colors.neutral.onDark,
  },
  backPill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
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
  scroll: {
    gap: 20,
    // paddingBottom is applied at the call site: it has to include the
    // safe-area inset to clear the floating bar and the mini player.
  },
  track: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.22)",
    overflow: "hidden",
  },
  fill: {
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primary.gold,
  },
  trackLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: colors.neutral.onDark,
  },
  empty: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.panel,
    padding: 14,
  },
  countChip: {
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  countChipDone: {
    backgroundColor: colors.primary.gold,
  },
  countLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
    color: colors.neutral.textSecondary,
  },
  countLabelDone: {
    color: colors.neutral.onDark,
  },
  complete: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.primary.goldWash,
    borderRadius: radius.panel,
    padding: 13,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    // Without this a wrapping row stretches its children to the line height,
    // which is what collapsed these tiles when they lost their in-flow child.
    alignItems: "flex-start",
    gap: GRID_GAP,
  },
  slot: {
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.neutral.border,
    backgroundColor: colors.neutral.surface,
    overflow: "hidden",
  },
  // Gold, not white: the ring is the reward, and a white ring on a near-white
  // page says nothing. An earned tile has to be legible across the grid.
  slotEarned: {
    borderStyle: "solid",
    borderColor: colors.primary.gold,
    backgroundColor: colors.neutral.card,
  },
  photo: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  photoLocked: {
    opacity: 0.18,
  },
  // The ribbon sits over a photograph, so it carries its own disc rather than
  // depending on whatever is behind it for contrast.
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.92)",
  },
  lockIcon: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  caption: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 10,
    paddingVertical: 8,
    // Nearly opaque: over a ghosted photograph on a pale surface a lighter
    // wash leaves the name floating in mush.
    backgroundColor: "rgba(255,255,255,0.96)",
  },
  captionEarned: {
    backgroundColor: "rgba(11,16,32,0.64)",
  },
  captionName: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.neutral.textPrimary,
  },
  captionMeta: {
    fontFamily: fontFamily.medium,
    fontSize: 10,
    lineHeight: 15,
    color: colors.neutral.textSecondary,
  },
  captionOnDark: {
    color: colors.neutral.onDark,
  },
  captionMetaOnDark: {
    color: colors.neutral.onDarkMuted,
  },
});
