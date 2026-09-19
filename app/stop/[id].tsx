import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Fragment } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { HeroImage } from "@/components/HeroImage";
import { useNarration } from "@/components/NarrationProvider";
import { PrimaryButton } from "@/components/PrimaryButton";
import { NotFound } from "@/components/NotFound";
import { SpeakerAvatar } from "@/components/SpeakerAvatar";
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
import { getStop, t } from "@/lib/content";
import { canEarnStamp, useAppStore } from "@/store/appStore";

export default function StopScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);
  const stamps = useAppStore((state) => state.stamps);
  const listenedStopIds = useAppStore((state) => state.listenedStopIds);
  const failedStopIds = useAppStore((state) => state.failedStopIds);
  const locationMode = useAppStore((state) => state.locationMode);
  const narration = useNarration();

  const canCheck = canEarnStamp(listenedStopIds, locationMode, id);

  const stop = getStop(id);
  if (!stop) return <NotFound what="stop" id={id} />;

  const photo = getStopPhoto(stop.id);
  const isActive = narration.activeStopId === stop.id;
  const isPlaying = isActive && narration.playing;
  const isStamped = Boolean(stamps[stop.id]);
  // One attempt per stop: a failed check closes this stop's stamp for good, so
  // the button has to stop inviting a retry it will not honour.
  const isMissed = !isStamped && failedStopIds.includes(stop.id);
  const percent = isActive ? Math.round(narration.progress * 100) : 0;

  const onPlayPress = () => narration.toggle(stop.id);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <HeroImage
        source={photo}
        height={300}
        square
        style={styles.hero}
        overlay={
          isStamped ? (
            <>
              <View />
              <View style={styles.stampChip}>
                <Ionicons name="ribbon" size={13} color={colors.neutral.onDark} />
                <Text style={styles.stampChipLabel}>{s("stampEarned", lang)}</Text>
              </View>
            </>
          ) : undefined
        }
      >
        <Text style={styles.heroOrder}>
          {String(stop.order).padStart(2, "0")}
        </Text>
        <Text style={styles.heroTitle}>{t(stop.name, lang)}</Text>
      </HeroImage>

      <Text className="body-md text-text-secondary">{t(stop.summary, lang)}</Text>

      {/* The primary act of this screen, so it looks like it. */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPlayPress}
        style={[styles.player, shadow.raised]}
      >
        <View style={styles.playButton}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={23}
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

      <Text className="body-lg">{t(stop.story, lang)}</Text>

      {/* Sits directly under the story because that is what it is about, and
          reads as three people rather than as a button because that is what is
          behind it. Never opens itself — see `app/discussion/[id].tsx`. */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => router.push(`/discussion/${stop.id}`)}
        style={[styles.discussion, shadow.card]}
      >
        <View style={styles.avatarStack}>
          {(["khoa", "quyen", "vy"] as const).map((sid, index) => (
            <View key={sid} style={index > 0 ? styles.avatarOverlap : undefined}>
              <SpeakerAvatar id={sid} size={30} ringed />
            </View>
          ))}
        </View>

        <View className="flex-1">
          <Text style={styles.discussionTitle}>{s("discussionOpen", lang)}</Text>
          <Text className="caption">{s("discussionOpenHint", lang)}</Text>
        </View>

        <Ionicons name="chevron-forward" size={16} color={colors.neutral.textSecondary} />
      </TouchableOpacity>

      <View className="gap-2">
        <Text className="h3">{s("facts", lang)}</Text>
        <View style={styles.factBox}>
          {stop.facts.map((fact, index) => (
            <Fragment key={t(fact.label, "en")}>
              {index > 0 && <View style={styles.divider} />}
              <View className="flex-row gap-3 items-baseline">
                <Text className="caption flex-1">{t(fact.label, lang)}</Text>
                <Text style={styles.factValue}>{t(fact.value, lang)}</Text>
              </View>
            </Fragment>
          ))}
        </View>
      </View>

      <View className="gap-3">
        <PrimaryButton
          label={
            isStamped
              ? s("alreadyStamped", lang)
              : isMissed
                ? s("checkMissed", lang)
                : s("startCheck", lang)
          }
          icon={isStamped ? "checkmark-circle" : isMissed ? "close-circle" : "ribbon"}
          onPress={() => router.push(`/check/${stop.id}`)}
          disabled={isStamped || isMissed || !canCheck}
        />
        {!canCheck && !isStamped && !isMissed && (
          <View style={styles.lockedNote}>
            <Ionicons name="lock-closed" size={13} color={colors.neutral.textSecondary} />
            <Text className="caption flex-1">{s("checkLocked", lang)}</Text>
          </View>
        )}

        <PrimaryButton
          label={s("askAbout", lang)}
          icon="chatbubble-ellipses-outline"
          variant="outline"
          // Only the stop's name travels, so "what am I looking at?" has an
          // antecedent. None of the curated story or sources go with it — the
          // assistant is not an authority on this monument.
          onPress={() =>
            router.push(`/assistant?place=${encodeURIComponent(t(stop.name, lang))}`)
          }
        />
      </View>

      <View className="gap-2">
        <Text className="h4">{s("sources", lang)}</Text>
        {stop.sources.length === 0 ? (
          <Text className="caption">{s("noSources", lang)}</Text>
        ) : (
          stop.sources.map((source) => (
            <View key={source.title} className="flex-row gap-2">
              <Text className="caption">•</Text>
              <Text className="caption flex-1">{source.title}</Text>
            </View>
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
