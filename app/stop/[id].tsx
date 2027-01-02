import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Fragment, useEffect, useRef } from "react";
import { Alert, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Community } from "@/components/Community";
import { HeroImage } from "@/components/HeroImage";
import { useNarration } from "@/components/NarrationProvider";
import { NotFound } from "@/components/NotFound";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SpeakerAvatar } from "@/components/SpeakerAvatar";
import { StoryText } from "@/components/StoryText";
import { storyPhotos } from "@/constants/storyPhotos";
import { getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import {
  colors,
  fontFamily,
  fontSize,
  letterSpacing,
  lineHeight,
  radius,
  shadow,
} from "@/constants/theme";
import { panoramaUrl } from "@/lib/panorama";
import { getCollection, getStop, t } from "@/lib/content";
import { canEarnStamp, useAppStore } from "@/store/appStore";
import { useAccount } from "@/store/accountStore";
import { record } from "@/store/learning";
import type { Lang, Source } from "@/types/heritage";

interface SourceLinkProps {
  source: Source;
  lang: Lang;
  compact?: boolean;
}

function SourceLink({ source, lang, compact }: SourceLinkProps) {
  const { url, title, publisher } = source;
  const label = compact && publisher ? publisher : title;
  if (!url) return <Text className="caption">{label}</Text>;
  return (
    <Text
      accessibilityRole="link"
      accessibilityLabel={title}
      className="caption text-indigo py-1"
      onPress={() => Linking.openURL(url).catch(() => Alert.alert(s("linkError", lang)))}
    >
      {label} ↗
    </Text>
  );
}

export default function StopScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);
  const guest = useAccount(state => !state.member);
  const stamps = useAppStore((state) => state.stamps);
  const listenedStopIds = useAppStore((state) => state.listenedStopIds);
  const scroll = useRef<ScrollView>(null);
  const storyTop = useRef(0);
  const locationMode = useAppStore((state) => state.locationMode);
  const narration = useNarration();

  const canCheck = canEarnStamp(listenedStopIds, locationMode, id);

  const stop = getStop(id);
  const entered = useRef(false);
  useEffect(()=>{
    if (entered.current || !stop) return;
    entered.current=true;
    if (!getCollection(id)) {
      record({kind:"open",story:id,id:crypto.randomUUID()});
      return;
    }
    if (narration.activeStopId!==id) narration.playStop(id);
  },[id,stop,narration]);
  if (!stop) return <NotFound what="stop" id={id} />;

  const collection = getCollection(stop.id);
  const photo = getStopPhoto(stop.id);
  const credit = storyPhotos[stop.id];
  const openCredit = (url: string) => Linking.openURL(url).catch(() => Alert.alert(s("linkError", lang)));
  const panorama = process.env.EXPO_OS === "web" && panoramaUrl(stop.id);
  const isActive = narration.activeStopId === stop.id;
  const isPlaying = isActive && narration.playing;
  const isStamped = Boolean(stamps[stop.id]);
  const percent = isActive ? Math.round(narration.progress * 100) : 0;

  const onPlayPress = () => narration.toggle(stop.id);

  return (
    <ScrollView
      ref={scroll}
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <HeroImage
        source={photo}
        height={collection ? 190 : 300}
        square
        style={styles.hero}
        overlay={
          isStamped ? (
            <>
              <View />
              <View style={styles.stampChip}>
                <Ionicons name="ribbon" size={12} color={colors.neutral.onDark} />
                <Text style={styles.stampChipLabel}>{s("stampEarned", lang)}</Text>
              </View>
            </>
          ) : undefined
        }
      >
        <Text style={styles.heroOrder}>
          {collection ? t(collection.name, lang) : String(stop.order).padStart(2, "0")}
        </Text>
        <Text style={styles.heroTitle}>{t(stop.name, lang)}</Text>
      </HeroImage>
      {credit && (
        <View className="gap-1">
          {credit.caption && <Text className="body-sm">{t(credit.caption, lang)}</Text>}
          <Text
            accessibilityRole="link"
            className="caption text-text-secondary underline"
            onPress={() => openCredit(credit.url)}
          >
            {s("photoCredit", lang)}: {credit.artist}
          </Text>
        </View>
      )}
      {panorama && (
        <TouchableOpacity
          accessibilityRole="button"
          className="flex-row items-center justify-center gap-2 bg-surface rounded-full py-3"
          onPress={() => {
            if (!isActive) narration.playStop(stop.id);
            router.push({ pathname: "/tour", params: { id: stop.id } });
          }}
        >
          <Ionicons name="globe-outline" size={15} color={colors.primary.indigo} />
          <Text className="h4">{s("viewPanorama", lang)}</Text>
        </TouchableOpacity>
      )}

      <Text className="body-md text-text-secondary text-justify">{t(stop.summary, lang)}</Text>

      {/* The primary act of this screen, so it looks like it. */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPlayPress}
        style={[styles.player, shadow.raised]}
      >
        <View style={styles.playButton}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={19}
            color={colors.primary.indigoDeep}
            // Optical centring: the play triangle's mass sits left of its box.
            style={isPlaying ? undefined : styles.playGlyph}
          />
        </View>

        <View className="flex-1">
          <Text style={styles.playerTitle}>
            {isPlaying ? s("pause", lang) : s("play", lang)}
          </Text>
          {isActive && narration.source === "speech" && (
            <Text style={styles.playerHint}>{s("speechVoice", lang)}</Text>
          )}
        </View>

        {isActive && <Text style={styles.playerPercent}>{percent}%</Text>}

        {/* Text-to-speech gives no other sign that the story is advancing, and
            the check will not open until it finishes. */}
        {isActive && (
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${percent}%` }]} />
          </View>
        )}
      </TouchableOpacity>

      {guest && (
        <View className="gap-1">
          <Text className="caption text-center">{s("practiceNotice", lang)}</Text>
          <PrimaryButton
            variant="ghost"
            label={s("signInForStamp", lang)}
            onPress={() => router.push({ pathname: "/check/[id]", params: { id: stop.id, earn: "1" } })}
          />
        </View>
      )}
      <Community key={stop.id} story={stop.id}/>
      <View onLayout={(event) => { storyTop.current = event.nativeEvent.layout.y; }}>
        <StoryText
          key={stop.id + lang}
          lang={lang}
          story={t(stop.story, lang)}
          citations={stop.storyCitations}
          onCollapse={() => scroll.current?.scrollTo({ y: storyTop.current, animated: true })}
        />
      </View>

      {/* Sits directly under the story because that is what it is about, and
          reads as three people rather than as a button because that is what is
          behind it. Never opens itself — see `app/discussion/[id].tsx`. */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => router.push(`/discussion/${stop.id}`)}
        style={[styles.discussion, shadow.card]}
      >
        <View style={styles.avatarStack}>
          {(["khoa", "quan", "vy"] as const).map((sid, index) => (
            <View key={sid} style={index > 0 ? styles.avatarOverlap : undefined}>
              <SpeakerAvatar id={sid} size={30} ringed />
            </View>
          ))}
        </View>

        <View className="flex-1">
          <Text style={styles.discussionTitle}>{s("discussionOpen", lang)}</Text>
          <Text className="caption">{s("discussionOpenHint", lang)}</Text>
        </View>

        <Ionicons name="chevron-forward" size={14} color={colors.neutral.textSecondary} />
      </TouchableOpacity>

      <View className="gap-2">
        <Text className="h3">{s("facts", lang)}</Text>
        <View style={styles.factBox}>
          {stop.facts.map((fact, index) => (
            <Fragment key={t(fact.label, "en")}>
              {index > 0 && <View style={styles.divider} />}
              {fact.sources?.length ? (
                <View className="gap-1">
                  <Text className="h4">{t(fact.label, lang)}</Text>
                  <Text className="body-sm text-justify">{t(fact.value, lang)}</Text>
                  {fact.sources.map((source) => (
                    <SourceLink key={source.title} source={source} lang={lang} compact />
                  ))}
                </View>
              ) : (
                <View className="flex-row gap-3 items-baseline">
                  <Text className="caption flex-1">{t(fact.label, lang)}</Text>
                  <Text style={styles.factValue}>{t(fact.value, lang)}</Text>
                </View>
              )}
            </Fragment>
          ))}
        </View>
      </View>

      <View className="gap-3">
        <PrimaryButton
          label={s(guest ? "practice" : isStamped ? "alreadyStamped" : "startCheck", lang)}
          icon={guest ? "clipboard-outline" : isStamped ? "checkmark-circle" : "ribbon"}
          onPress={() => router.push(`/check/${stop.id}`)}
          disabled={isStamped || !canCheck}
        />
        {!canCheck && !isStamped && (
          <View style={styles.lockedNote}>
            <Ionicons name="lock-closed" size={12} color={colors.neutral.textSecondary} />
            <Text className="caption flex-1">{s("checkLocked", lang)}</Text>
          </View>
        )}

        <PrimaryButton
          label={s("askAbout", lang)}
          icon="chatbubble-ellipses-outline"
          variant="outline"
          onPress={() => router.push({ pathname: "/assistant", params: { stopId: stop.id } })}
        />
      </View>

      <View className="gap-2">
        <Text className="h4">{s("sources", lang)}</Text>
        {stop.sources.length === 0 ? (
          <Text className="caption">{s("noSources", lang)}</Text>
        ) : (
          stop.sources.map((source) => (
            <SourceLink key={source.title} source={source} lang={lang} />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  content: {
    padding: 16,
    gap: 20,
    paddingBottom: 56,
  },
  hero: {
    // Full-bleed: the scroll view pads its content, so the hero cancels that
    // padding to run edge to edge the way a travel guide's plate does.
    marginHorizontal: -16,
    marginTop: -16,
  },
  heroOrder: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
    letterSpacing: 1.4,
    color: colors.neutral.onDarkMuted,
    marginBottom: 2,
  },
  heroTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    letterSpacing: letterSpacing.display,
    color: colors.neutral.onDark,
  },
  stampChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.primary.gold,
    borderRadius: radius.pill,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  stampChipLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 11,
    color: colors.neutral.onDark,
  },
  player: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.primary.indigoDeep,
    borderRadius: radius.card,
    padding: 16,
    overflow: "hidden",
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.onDark,
  },
  playGlyph: {
    marginLeft: 3,
  },
  playerTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    color: colors.neutral.onDark,
  },
  playerHint: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 18,
    color: colors.neutral.onDarkMuted,
  },
  playerPercent: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: colors.neutral.onDarkMuted,
  },
  track: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  fill: {
    height: 4,
    backgroundColor: colors.primary.gold,
  },
  discussion: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.card,
    padding: 14,
  },
  avatarStack: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarOverlap: {
    // Overlapping discs read as a group standing together; spaced out they read
    // as three unrelated icons.
    marginLeft: -10,
  },
  discussionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.bodySm,
    color: colors.neutral.textPrimary,
  },
  factBox: {
    backgroundColor: colors.neutral.card,
    borderRadius: radius.panel,
    padding: 16,
    gap: 12,
    ...shadow.card,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.neutral.border,
  },
  factValue: {
    flex: 1.4,
    fontFamily: fontFamily.semiBold,
    fontSize: 13,
    lineHeight: 20,
    color: colors.neutral.textPrimary,
  },
  lockedNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.control,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
