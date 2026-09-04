import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ASSISTANT_FAB_STACK, AssistantFab } from "@/components/AssistantFab";
import { GradientHeader } from "@/components/GradientHeader";
import { HeroImage } from "@/components/HeroImage";
import { OfflineBadge } from "@/components/OfflineBadge";
import { PressableScale } from "@/components/PressableScale";
import { getRoutePhoto } from "@/constants/images";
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
  tabBar,
} from "@/constants/theme";
import { routeProgress, routes, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";
import { useAssetStore } from "@/store/assetStore";
import type { Route } from "@/types/heritage";

/** How far the progress card rides up over the header's bottom edge. */
const CARD_OVERLAP = 44;

/**
 * Room under the last destination card for the floating assistant.
 *
 * Measures the button *and* its bubble, which is permanent — derived from the
 * component rather than guessed, so resizing either cannot leave the last
 * card's download row stranded underneath. The safe-area inset is added on top
 * at the call site: this screen is outside the tabs, so nothing else is already
 * clearing the bottom edge for it.
 */
const FAB_CLEARANCE = ASSISTANT_FAB_STACK + 24;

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
  const totalStops = routes.reduce((sum, route) => sum + route.stops.length, 0);

  const assetStates = useAssetStates();
  const insets = useSafeAreaInsets();

  const open = (route: Route) => {
    setActiveRoute(route.id);
    router.push("/route");
  };

  return (
    <View style={styles.screen}>
      {/* The header paints behind the status bar, so its glyphs have to invert. */}
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + FAB_CLEARANCE },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <GradientHeader overlap={CARD_OVERLAP}>
          <View className="flex-row items-start justify-between gap-3">
            <View className="flex-1">
              <Text style={styles.headerTitle}>{s("destinations", lang)}</Text>
              <Text style={styles.headerSub}>{s("destinationsIntro", lang)}</Text>
            </View>

            <PressableScale
              onPress={() => setLang(lang === "vi" ? "en" : "vi")}
              scaleTo={0.92}
              style={styles.langPill}
            >
              <Text style={styles.langLabel}>{lang.toUpperCase()}</Text>
            </PressableScale>
          </View>
        </GradientHeader>

        <View style={styles.body}>
          {/* Lifted over the header's edge. Overlap is the cheapest depth there
              is, and it puts the one number the visitor cares about at the seam
              between the two halves of the screen. */}
          <Animated.View
            entering={FadeInDown.duration(motion.duration.base)}
            style={[styles.summary, shadow.raised, { marginTop: -CARD_OVERLAP }]}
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
          </Animated.View>

          <View className="gap-4">
            {routes.map((route, index) => {
              const { earned, total } = routeProgress(route.id, stampedIds);
              const complete = earned === total;

              return (
                <Animated.View
                  key={route.id}
                  entering={FadeInDown.delay((index + 1) * motion.stagger).duration(
                    motion.duration.base
                  )}
                  style={[styles.card, shadow.raised]}
                >
                  <PressableScale onPress={() => open(route)} scaleTo={0.985}>
                    <HeroImage
                      source={getRoutePhoto(route.id)}
                      height={230}
                      flatBottom
                      overlay={
                        <>
                          <View />
                          <View style={[styles.countChip, complete && styles.countChipDone]}>
                            <Ionicons
                              name="ribbon"
                              size={12}
                              color={complete ? colors.neutral.onDark : colors.primary.gold}
                            />
                            <Text style={styles.countLabel}>
                              {earned}/{total}
                            </Text>
                          </View>
                        </>
                      }
                    >
                      <Text style={styles.cardTitle}>{t(route.name, lang)}</Text>

                      <View className="flex-row items-center gap-4 mt-1.5">
                        <View className="flex-row items-center gap-1.5">
                          <Ionicons name="footsteps" size={13} color={colors.neutral.onDark} />
                          <Text style={styles.cardMeta}>
                            {total} {s("stopsLabel", lang)}
                          </Text>
                        </View>

                        <View style={styles.startRow}>
                          <Text style={styles.startLabel}>{s("routeTitle", lang)}</Text>
                          <Ionicons name="arrow-forward" size={13} color={colors.neutral.onDark} />
                        </View>
                      </View>
                    </HeroImage>
                  </PressableScale>

                  <OfflineBadge
                    state={assetStates.byRoute[route.id] ?? { phase: "absent", progress: 0, bytes: 0 }}
                    lang={lang}
                    onDownload={() => assetStates.download(route.id)}
                    onRemove={() => assetStates.remove(route.id)}
                  />
                </Animated.View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* This screen sits outside the tabs, so it has no floating furniture to
          stack against — it positions the button itself, at the same inset the
          tab bar uses so the two agree wherever the visitor came from. */}
      <View
        style={[styles.fab, { bottom: insets.bottom + tabBar.gap }]}
        pointerEvents="box-none"
      >
        <AssistantFab />
      </View>
    </View>
  );
}

/**
 * Download state for every destination.
 *
 * `revision` is read but unused: the media accessors are synchronous and
 * therefore not reactive, so subscribing to it is what re-renders these cards
 * when a download finishes.
 */
function useAssetStates() {
  const byRoute = useAssetStore((state) => state.byRoute);
  const download = useAssetStore((state) => state.download);
  const remove = useAssetStore((state) => state.remove);
  useAssetStore((state) => state.revision);
  return { byRoute, download, remove };
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scroll: {
    // paddingBottom is applied at the call site: it has to include the
    // safe-area inset to clear the floating assistant button.
  },
  body: {
    paddingHorizontal: 16,
    gap: 20,
  },
  fab: {
    position: "absolute",
    right: tabBar.inset,
    alignItems: "flex-end",
  },
  headerTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    letterSpacing: letterSpacing.display,
    color: colors.neutral.onDark,
  },
  headerSub: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.bodySm,
    lineHeight: lineHeight.bodySm,
    color: colors.neutral.onDarkMuted,
    marginTop: 4,
  },
  langPill: {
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
  card: {
    borderRadius: radius.hero,
    backgroundColor: colors.neutral.card,
    // Keeps the photograph's corners inside the card's, so the footer joins it
    // without a seam.
    overflow: "hidden",
  },
  cardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.h1,
    lineHeight: lineHeight.h1,
    letterSpacing: letterSpacing.h1,
    color: colors.neutral.onDark,
  },
  cardMeta: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.caption,
    lineHeight: lineHeight.caption,
    color: colors.neutral.onDark,
  },
  startRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  startLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.caption,
    color: colors.neutral.onDark,
  },
  countChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(11,16,32,0.55)",
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  countChipDone: {
    backgroundColor: colors.primary.gold,
  },
  countLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
    color: colors.neutral.onDark,
  },
});
