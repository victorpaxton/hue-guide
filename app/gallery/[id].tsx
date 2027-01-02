import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInLeft, FadeInRight, useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CommunityPhoto } from "@/components/CommunityPhoto";
import { NotFound } from "@/components/NotFound";
import { PrimaryButton } from "@/components/PrimaryButton";
import { getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, radius, shadow } from "@/constants/theme";
import { useGallery } from "@/hooks/useGallery";
import { getStop, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";
import type { GuideStory } from "@/types/heritage";

export default function GalleryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const story = getStop(id);
  return story ? <Album key={id} story={story} /> : <NotFound what="stop" id={id} />;
}

interface AlbumProps {
  story: GuideStory;
}

function Album({ story }: AlbumProps) {
  const { id } = story;
  const lang = useAppStore((state) => state.lang);
  const stamp = useAppStore((state) => state.stamps[id]);
  const { data, failed, retry } = useGallery(id);
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const touch = useRef({ x: 0, y: 0 });
  const [page, setPage] = useState(0);
  const [forward, setForward] = useState(true);
  const photos = data?.photos ?? [];
  const current = Math.min(page, Math.max(0, photos.length - 1));
  const revision = photos[current];
  const title = t(story.name, lang);
  function turn(step: number) {
    if (photos.length < 2) return;
    setForward(step > 0);
    setPage((current + step + photos.length) % photos.length);
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={[styles.album, { paddingBottom: insets.bottom + 32 }]}
    >
      <View className="flex-row items-center gap-3">
        <View style={styles.rule} />
        <Text className="caption uppercase text-indigo">{s("album", lang)}</Text>
        <View style={styles.rule} />
      </View>
      <Text className="h1 text-center">{title}</Text>
      {failed ? (
        <>
          <Text className="body-sm text-center">{s("galleryUnavailable", lang)}</Text>
          <PrimaryButton label={s("reloadView", lang)} onPress={retry} />
        </>
      ) : !data ? (
        <ActivityIndicator color={colors.primary.indigo} />
      ) : (
        <>
          <Text className="body-sm text-center text-text-secondary">
            {data.students} {s("studentCount", lang)}
            {` · ${data.total} ${s("sharedCount", lang)}`}
          </Text>
          <View
            style={styles.stack}
            onTouchStart={({ nativeEvent }) => {
              const point = nativeEvent.changedTouches[0];
              touch.current = { x: point.pageX, y: point.pageY };
            }}
            onTouchEnd={({ nativeEvent }) => {
              const point = nativeEvent.changedTouches[0];
              const dx = point.pageX - touch.current.x;
              const dy = point.pageY - touch.current.y;
              if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) turn(dx < 0 ? 1 : -1);
            }}
          >
            <View pointerEvents="none" style={[styles.paper, styles.back, shadow.card]} />
            <View pointerEvents="none" style={[styles.paper, styles.middle, shadow.card]} />
            <Animated.View
              key={revision ?? "cover"}
              style={[styles.paper, shadow.raised]}
              entering={reduced ? undefined : (forward ? FadeInRight : FadeInLeft).duration(240)}
            >
              {revision ? (
                <CommunityPhoto revision={revision} own={stamp?.photoFile === `${revision}.jpg`} />
              ) : (
                <Image
                  source={getStopPhoto(id)}
                  accessibilityLabel={title}
                  contentFit="cover"
                  style={styles.cover}
                />
              )}
              <View style={styles.imprint}>
                <View className="flex-1 gap-1">
                  <Text className="caption uppercase text-text-secondary">
                    {s(revision ? "postcard" : "guidePhoto", lang)}
                  </Text>
                  <Text className="h4 text-indigo-deep">{title}</Text>
                </View>
                <View style={styles.seal}>
                  <Ionicons name="flower-outline" size={16} color={colors.primary.indigo} />
                  <Text className="caption text-indigo">HUẾ</Text>
                </View>
              </View>
            </Animated.View>
          </View>
          {photos.length > 1 && (
            <View className="flex-row items-center justify-center gap-5">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s("previousPage", lang)}
                onPress={() => turn(-1)}
                style={styles.arrow}
              >
                <Ionicons name="arrow-back" size={16} color={colors.primary.indigo} />
              </Pressable>
              <Text
                className="h4 text-indigo-deep"
                accessibilityLiveRegion="polite"
              >{`${current + 1} / ${photos.length}`}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s("nextPage", lang)}
                onPress={() => turn(1)}
                style={styles.arrow}
              >
                <Ionicons name="arrow-forward" size={16} color={colors.primary.indigo} />
              </Pressable>
            </View>
          )}
          <Text className="body-sm text-center text-text-secondary">
            {s(revision ? "galleryInfo" : "galleryEmpty", lang)}
          </Text>
        </>
      )}
      {stamp ? (
        <PrimaryButton
          icon={stamp.photoFile ? "images-outline" : "camera-outline"}
          label={s(
            !stamp.photoFile
              ? "addSouvenir"
              : stamp.sharing === "private"
                ? "sharePhoto"
                : "myPhoto",
            lang,
          )}
          onPress={() => router.dismissTo(`/photo/${id}`)}
        />
      ) : (
        <Text className="body-sm text-center">{s("earnedFirst", lang)}</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  album: { width: "100%", maxWidth: 540, alignSelf: "center", padding: 20, gap: 12 },
  rule: { flex: 1, height: 1, backgroundColor: colors.neutral.border },
  stack: { marginHorizontal: 10, marginVertical: 16, touchAction: "pan-y" },
  paper: { backgroundColor: colors.neutral.card, padding: 12, borderRadius: 5 },
  back: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.primary.indigoWash,
    transform: [{ rotate: "-5deg" }],
  },
  middle: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.neutral.surface,
    transform: [{ rotate: "4deg" }],
  },
  cover: { width: "100%", aspectRatio: 4 / 3 },
  imprint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 12,
    marginTop: 6,
    borderTopWidth: 1,
    borderColor: colors.neutral.border,
    borderStyle: "dashed",
  },
  seal: {
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.primary.indigo,
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-12deg" }],
  },
  arrow: {
    width: 46,
    height: 46,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.surface,
  },
});
