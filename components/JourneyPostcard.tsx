import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { type SharedValue } from "react-native-reanimated";

import { OfflineBadge } from "@/components/OfflineBadge";
import { PressableScale } from "@/components/PressableScale";
import { getRoutePhoto, getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, fontFamily, shadow } from "@/constants/theme";
import { usePostcard } from "@/hooks/usePostcard";
import { getStops, routeProgress, t } from "@/lib/content";
import { panoramaUrl } from "@/lib/panorama";
import { useAssetStore } from "@/store/assetStore";
import type { Lang, Route, Stop } from "@/types/heritage";

interface JourneyPostcardProps {
  route: Route;
  index: number;
  totalRoutes: number;
  lang: Lang;
  stampedIds: string[];
  scrollY: SharedValue<number>;
  onMap: () => void;
  onTour: (stop: Stop) => void;
}

export function JourneyPostcard({
  route,
  index,
  totalRoutes,
  lang,
  stampedIds,
  scrollY,
  onMap,
  onTour,
}: JourneyPostcardProps) {
  const { card, onLayout, photoStyle } = usePostcard(scrollY);
  const stops = getStops(route.id);
  const { earned, total } = routeProgress(route.id, stampedIds);
  const name = t(route.name, lang);
  const panoramic = process.env.EXPO_OS === "web" && stops.some((stop) => panoramaUrl(stop.id));
  const [expanded, setExpanded] = useState(false);
  const download = useAssetStore((state) => state.download);
  const remove = useAssetStore((state) => state.remove);
  const media = useAssetStore((state) => state.byRoute[route.id]);
  useAssetStore((state) => state.revision);
  const ready = media?.phase === "ready";
  const failed = media?.phase === "failed";
  const offlineLabel = s(
    ready ? "availableOffline" : failed ? "downloadFailed" : "downloadOffline",
    lang,
  );

  return (
    <View>
      <View className="flex-row items-center gap-2">
        <View className="flex-1 flex-row items-center gap-2">
          <View style={styles.number}>
            <Image source={require("@/assets/images/atlas/number.svg")} style={StyleSheet.absoluteFill} />
            <Text style={styles.ordinal}>{String(index + 1).padStart(2, "0")}</Text>
          </View>
          <View className="flex-1">
            <Text className="h2 text-indigo-deep">{name}</Text>
            <View className="flex-row items-center gap-1.5 mt-1">
              <Ionicons name="footsteps-outline" size={13} color={colors.neutral.textSecondary} />
              <Text className="caption mr-2">{total}</Text>
              <Ionicons name="ribbon" size={14} color={colors.primary.gold} />
              <Text className="caption">
                {earned}/{total}
              </Text>
            </View>
          </View>
        </View>
        {!route.bundledOnly && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${offlineLabel} · ${name}`}
            accessibilityState={{ expanded }}
            aria-expanded={expanded}
            onPress={() => setExpanded(!expanded)}
          >
            <View style={[styles.icon, styles.download]}>
              <Ionicons
                name={ready ? "checkmark-circle" : failed ? "alert-circle" : "download-outline"}
                size={17}
                color={colors.primary.indigoDeep}
              />
            </View>
          </Pressable>
        )}
      </View>
      {!route.bundledOnly && expanded && (
        <OfflineBadge
          state={media ?? { phase: "absent", progress: 0, bytes: 0 }}
          lang={lang}
          onDownload={() => download(route.id)}
          onRemove={() => remove(route.id)}
        />
      )}
      <View style={styles.scene}>
        <PressableScale onPress={onMap} accessibilityLabel={name} scaleTo={0.985}>
          <Animated.View ref={card} onLayout={onLayout} collapsable={false} style={styles.cover}>
            <Animated.View style={[StyleSheet.absoluteFill, photoStyle]}>
              <Image
                source={getRoutePhoto(route.id)}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
              />
            </Animated.View>
            <Image
              source={require("@/assets/images/atlas/paper-edge.svg")}
              contentFit="fill"
              style={styles.edge}
            />
          </Animated.View>
        </PressableScale>
        <View style={styles.actions}>
          <Pressable
            onPress={onMap}
            accessibilityRole="button"
            accessibilityLabel={`${s("postcardMap", lang)} · ${name}`}
          >
            <View style={[styles.icon, styles.map, shadow.raised]}>
              <Ionicons name="map-outline" size={18} color={colors.primary.indigoDeep} />
            </View>
          </Pressable>
          <Pressable
            onPress={() => onTour(stops[0])}
            accessibilityRole="button"
            accessibilityLabel={`${s(panoramic ? "postcardTour" : "tourEnter", lang)} · ${name}`}
          >
            <View style={[styles.icon, styles.tour, shadow.raised]}>
              <MaterialCommunityIcons
                name={panoramic ? "rotate-360" : "panorama-outline"}
                size={24}
                color={colors.neutral.onDark}
              />
            </View>
          </Pressable>
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.strip}
        contentContainerStyle={styles.stamps}
      >
        {stops.map((stop, position) => {
          const stamped = stampedIds.includes(stop.id);
          const label = t(stop.name, lang);
          const photo = getStopPhoto(stop.id);
          return (
            <Pressable
              key={stop.id}
              accessibilityRole="button"
              accessibilityLabel={stamped ? `${label}. ${s("alreadyStamped", lang)}` : label}
              onPress={() => onTour(stop)}
              style={styles.stop}
            >
              <View style={styles.stamp}>
                <Image
                  source={require("@/assets/images/atlas/perforation.svg")}
                  style={StyleSheet.absoluteFill}
                />
                {photo ? (
                  <Image
                    source={photo}
                    contentFit="cover"
                    style={stop.id === "lang-minh-mang.minh-lau" ? styles.upright : styles.print}
                  />
                ) : (
                  // Don't substitute a different landmark for a missing stop photograph.
                  <Text className="h3 text-indigo-deep">{String(position + 1).padStart(2, "0")}</Text>
                )}
                {stamped && (
                  <View style={styles.earned}>
                    <Ionicons name="checkmark" size={12} color={colors.neutral.onDark} />
                  </View>
                )}
              </View>
              <Text style={styles.label}>{label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      {index < totalRoutes - 1 && (
        <View style={styles.break} pointerEvents="none">
          <View style={styles.rule} />
          <View style={styles.diamond} />
          <View style={styles.rule} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  number: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  ordinal: { fontFamily: fontFamily.bold, fontSize: 14, color: colors.neutral.onDark },
  scene: { marginHorizontal: -16, marginTop: 10 },
  cover: { width: "100%", aspectRatio: 16 / 9, overflow: "hidden" },
  edge: { position: "absolute", width: "100%", bottom: -1, height: 14 },
  actions: { position: "absolute", right: 12, bottom: 9, flexDirection: "row" },
  icon: { margin: 4, width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  download: { backgroundColor: colors.neutral.surface },
  map: { backgroundColor: colors.neutral.card },
  tour: { backgroundColor: colors.primary.indigo, borderWidth: 2, borderColor: colors.neutral.card },
  strip: { marginHorizontal: -16 },
  stamps: { flexGrow: 1, justifyContent: "center", paddingHorizontal: 12, paddingTop: 6, gap: 6 },
  stop: { alignItems: "center", width: 92, gap: 4 },
  stamp: { width: 88, height: 66, alignItems: "center", justifyContent: "center" },
  print: { width: 74, height: 52 },
  // Both Minh Lâu sources are sideways and have no EXIF orientation.
  upright: { width: 52, height: 74, transform: [{ rotate: "90deg" }] },
  earned: {
    position: "absolute",
    top: -2,
    right: -1,
    borderRadius: 12,
    padding: 3,
    borderColor: colors.neutral.background,
    borderWidth: 2,
    backgroundColor: colors.primary.gold,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 11,
    lineHeight: 16,
    textAlign: "center",
    color: colors.neutral.textPrimary,
  },
  break: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 21 },
  rule: { height: 1, flex: 1, backgroundColor: colors.neutral.border },
  diamond: {
    width: 7,
    height: 7,
    backgroundColor: colors.map.stoneEdge,
    transform: [{ rotate: "45deg" }],
  },
});
