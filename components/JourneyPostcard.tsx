import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { type SharedValue } from "react-native-reanimated";

import { HeroImage } from "@/components/HeroImage";
import { OfflineBadge } from "@/components/OfflineBadge";
import { PressableScale } from "@/components/PressableScale";
import { getRoutePhoto, getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, fontFamily, radius, shadow } from "@/constants/theme";
import { usePostcard } from "@/hooks/usePostcard";
import { getStops, routeProgress, t } from "@/lib/content";
import { panoramaUrl } from "@/lib/panorama";
import { useAssetStore } from "@/store/assetStore";
import type { Lang, Route, Stop } from "@/types/heritage";

interface JourneyPostcardProps {
  route: Route;
  lang: Lang;
  stampedIds: string[];
  scrollY: SharedValue<number>;
  onMap: () => void;
  onTour: (stop: Stop) => void;
}

export function JourneyPostcard({ route, lang, stampedIds, scrollY, onMap, onTour }: JourneyPostcardProps) {
  const stops = getStops(route.id);
  const { earned, total } = routeProgress(route.id, stampedIds);
  const name = t(route.name, lang);
  const panoramic = process.env.EXPO_OS === "web" && stops.some(stop => panoramaUrl(stop.id));
  const [expanded, setExpanded] = useState(false);
  const download = useAssetStore(state => state.download);
  const remove = useAssetStore(state => state.remove);
  const media = useAssetStore(state => state.byRoute[route.id]);
  useAssetStore(state => state.revision);
  const ready = media?.phase === "ready";
  const failed = media?.phase === "failed";
  const offlineLabel = s(ready ? "availableOffline" : failed ? "downloadFailed" : "downloadOffline", lang);

  const { card, photoStyle, onLayout } = usePostcard(scrollY);

  return (
    <Animated.View ref={card} collapsable={false} onLayout={onLayout} style={[styles.card, shadow.card]}>
      <PressableScale onPress={onMap} accessibilityLabel={name} scaleTo={0.985}>
        <HeroImage source={getRoutePhoto(route.id)} height={215} flatBottom photoStyle={photoStyle}>
          <Text className="h1 text-white">{name}</Text>
          <View className="flex-row items-center gap-2 mt-1">
            <Ionicons name="footsteps-outline" size={14} color={colors.neutral.onDark} />
            <Text className="caption text-white">{total} {s("stopsLabel", lang)}</Text>
            <Ionicons name="ribbon" size={15} color={colors.primary.goldWash} />
            <Text className="caption text-white">{earned}/{total} {s("stamps", lang).toLowerCase()}</Text>
          </View>
        </HeroImage>
      </PressableScale>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${offlineLabel} · ${name}`}
        accessibilityState={{ expanded }}
        onPress={() => setExpanded(!expanded)}
        style={[styles.icon, styles.download]}
      >
        <Ionicons name={ready ? "checkmark-circle" : failed ? "alert-circle" : "download-outline"} size={20} color={colors.neutral.onDark} />
      </Pressable>
      <View style={styles.actions}>
        <Pressable
          onPress={onMap}
          accessibilityRole="button"
          accessibilityLabel={`${s("postcardMap", lang)} · ${name}`}
          style={styles.icon}
        >
          <Ionicons name="map-outline" size={23} color={colors.neutral.onDark} />
        </Pressable>
        <Pressable
          onPress={() => onTour(stops[0])}
          accessibilityRole="button"
          accessibilityLabel={`${s(panoramic ? "postcardTour" : "tourEnter", lang)} · ${name}`}
          style={styles.icon}
        >
          <MaterialCommunityIcons
            name={panoramic ? "rotate-360" : "panorama-outline"}
            size={29}
            color={colors.neutral.onDark}
          />
        </Pressable>
      </View>
      {expanded && (
        <OfflineBadge
          state={media ?? { phase: "absent", progress: 0, bytes: 0 }}
          lang={lang}
          onDownload={() => download(route.id)}
          onRemove={() => remove(route.id)}
        />
      )}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.trail}>
        {stops.map((stop, index) => {
          const stamped = stampedIds.includes(stop.id);
          const label = t(stop.name, lang);
          return (
            <Pressable key={stop.id} accessibilityRole="button"
              accessibilityLabel={stamped ? `${label}. ${s("alreadyStamped", lang)}` : label}
              onPress={() => onTour(stop)} style={styles.stop}>
              {index > 0 && <View style={styles.connector} />}
              <View style={[styles.ring, stamped && styles.earned]}>
                <Image source={getStopPhoto(stop.id)} contentFit="cover" style={styles.thumb} />
                {stamped && <View style={styles.seal}><Ionicons name="checkmark" size={13} color={colors.neutral.onDark} /></View>}
              </View>
              <Text numberOfLines={2} style={styles.label}>{label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.hero, backgroundColor: colors.neutral.card, overflow: "hidden" },
  download: { position: "absolute", left: 12, top: 12 },
  actions: { position: "absolute", right: 12, top: 12, flexDirection: "row", gap: 8 },
  icon: {
    width: 44, height: 44, borderRadius: 22,
    alignItems: "center", justifyContent: "center",
    backgroundColor: "rgba(15,12,9,0.62)",
  },
  trail: { paddingHorizontal: 6, paddingVertical: 14 },
  stop: { alignItems: "center", width: 86, gap: 6 },
  connector: { position: "absolute", left: -17, width: 34, top: 26, height: 2, backgroundColor: colors.neutral.border },
  ring: { padding: 2, borderRadius: 28, borderWidth: 2, borderColor: colors.neutral.border },
  earned: { borderColor: colors.primary.gold },
  thumb: { width: 46, height: 46, borderRadius: 23 },
  seal: { position: "absolute", bottom: -2, right: -2, backgroundColor: colors.primary.gold, padding: 2, borderRadius: 12 },
  label: { fontFamily: fontFamily.medium, fontSize: 11, lineHeight: 16, color: colors.neutral.textPrimary, paddingHorizontal: 3, textAlign: "center" },
});
