import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { NotFound } from "@/components/NotFound";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SpeakerAvatar } from "@/components/SpeakerAvatar";
import { s } from "@/constants/strings";
import { colors, fontFamily, fontSize, lineHeight, motion, radius, shadow } from "@/constants/theme";
import { getStop, t } from "@/lib/content";
import { hasApiKey, speakers, type SpeakerId } from "@/lib/discussion";
import { useAppStore } from "@/store/appStore";
import { keyFor, useDiscussionStore } from "@/store/discussionStore";

/**
 * How long each classmate appears to be typing before their turn lands.
 *
 * Long enough to read as someone composing a sentence, short enough that a
 * seven-turn thread is done in well under ten seconds. The whole reply already
 * arrived in one request — this is pacing, not loading, and it is spent only
 * once per discussion (see `fresh` in `store/discussionStore.ts`).
 */
const TURN_DELAY_MS = 1100;

/** Three dots that pulse in sequence, the way a chat app shows someone typing. */
function TypingDots() {
  return (
    <View style={styles.typingBubble}>
      {[0, 1, 2].map((index) => (
        <TypingDot key={index} index={index} />
      ))}
    </View>
  );
}

function TypingDot({ index }: { index: number }) {
  const opacity = useSharedValue(0.25);

  useEffect(() => {
    opacity.value = withDelay(
      index * 160,
      withRepeat(withSequence(withTiming(1, { duration: 320 }), withTiming(0.25, { duration: 320 })), -1)
    );
  }, [index, opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={[styles.typingDot, style]} />;
}

/**
 * Three classmates talking over the stop the visitor has just heard.
 *
 * Opened deliberately from the stop screen, never on arrival: the walk's own
 * loop is narration into a pocket, and a conversation that started itself would
 * compete with the building in front of the visitor. This is what they read
 * afterwards, sitting down.
 *
 * The text is generated and says so. It sits one tap from cited heritage prose,
 * so the label is not decoration — see `lib/discussion.ts` on why this request,
 * unlike the assistant's, is grounded in the stop's own sources.
 */
export default function DiscussionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);

  const entry = useDiscussionStore((state) => state.byKey[keyFor(id, lang)]);
  const load = useDiscussionStore((state) => state.load);
  const markPlayed = useDiscussionStore((state) => state.markPlayed);

  /** How many turns are on screen. Grows on a timer the first time only. */
  const [revealed, setRevealed] = useState(0);

  const stop = getStop(id);

  useEffect(() => {
    if (stop) void load(stop, lang);
  }, [stop, lang, load]);

  const turns = entry?.discussion?.turns;

  useEffect(() => {
    if (!turns) return;

    // Read before: the conversation is history now, so render it whole rather
    // than making someone sit through it a second time.
    if (!entry?.fresh) {
      setRevealed(turns.length);
      return;
    }

    if (revealed >= turns.length) {
      markPlayed(id, lang);
      return;
    }

    const timer = setTimeout(() => setRevealed((count) => count + 1), TURN_DELAY_MS);
    return () => clearTimeout(timer);
  }, [turns, revealed, entry?.fresh, id, lang, markPlayed]);

  if (!stop) return <NotFound what="stop" id={id} />;

  const keyMissing = !hasApiKey();
  const failed = entry?.phase === "failed" || keyMissing;
  const shown = turns?.slice(0, revealed) ?? [];
  const typing = Boolean(turns) && revealed < (turns?.length ?? 0);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View className="gap-1">
        <Text className="h3">{t(stop.name, lang)}</Text>
        <Text className="caption">{s("discussionOpenHint", lang)}</Text>
      </View>

      {/* Who is in the room, before anyone has spoken. */}
      <View style={styles.cast}>
        {(Object.keys(speakers) as SpeakerId[]).map((sid) => (
          <View key={sid} style={styles.castMember}>
            <SpeakerAvatar id={sid} />
            <View className="flex-1">
              <Text style={styles.castName}>{speakers[sid].name}</Text>
              <View style={styles.badge}>
                <Ionicons
                  name={speakers[sid].icon}
                  size={11}
                  color={colors.neutral.textSecondary}
                />
                <Text style={styles.badgeLabel}>{t(speakers[sid].role, lang)}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.notice}>
        <Ionicons name="sparkles-outline" size={14} color={colors.primary.indigo} />
        <View className="flex-1 gap-0.5">
          <Text style={styles.noticeLabel}>{s("discussionLabel", lang)}</Text>
          <Text className="caption">{s("discussionGrounded", lang)}</Text>
        </View>
      </View>

      {failed ? (
        <View className="gap-3">
          <View style={styles.errorBox}>
            <Ionicons name="cloud-offline-outline" size={16} color={colors.semantic.error} />
            <Text className="caption flex-1">
              {keyMissing ? s("assistantNoKey", lang) : s("discussionFailed", lang)}
            </Text>
          </View>
          {!keyMissing && (
            <PrimaryButton
              label={s("retry", lang)}
              icon="refresh"
              variant="outline"
              onPress={() => {
                useDiscussionStore.setState((state) => {
                  const next = { ...state.byKey };
                  delete next[keyFor(id, lang)];
                  return { byKey: next };
                });
                setRevealed(0);
                void load(stop, lang);
              }}
            />
          )}
        </View>
      ) : (
        <View className="gap-3">
          {shown.map((turn, index) => (
            <Animated.View
              key={`${turn.speaker}-${index}`}
              entering={FadeInDown.duration(motion.duration.base)}
              style={styles.turn}
            >
              <SpeakerAvatar id={turn.speaker} />
              <View className="flex-1 gap-1">
                <Text style={styles.turnName}>{speakers[turn.speaker].name}</Text>
                <View style={[styles.bubble, shadow.card]}>
                  <Text style={styles.bubbleText}>{turn.text}</Text>
                </View>
              </View>
            </Animated.View>
          ))}

          {(typing || entry?.phase === "loading") && (
            <Animated.View entering={FadeIn} style={styles.turn}>
              <SpeakerAvatar id={turns?.[revealed]?.speaker ?? "khoa"} />
              <TypingDots />
            </Animated.View>
          )}

          {entry?.phase === "loading" && (
            <Text className="caption">{s("discussionLoading", lang)}</Text>
          )}

          {/* Held back until the talking stops, so it reads as the note you
              write at the end rather than a summary you could skip to. */}
          {!typing && entry?.discussion?.remember ? (
            <Animated.View
              entering={FadeInDown.duration(motion.duration.base)}
              style={styles.remember}
            >
              <View style={styles.rememberHead}>
                <Ionicons name="bookmark" size={14} color={colors.primary.indigo} />
                <Text style={styles.rememberTitle}>{s("discussionRemember", lang)}</Text>
              </View>
              <Text style={styles.rememberBody}>{entry.discussion.remember}</Text>
            </Animated.View>
          ) : null}
        </View>
      )}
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
    gap: 18,
    paddingBottom: 56,
  },
  cast: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.card,
    padding: 12,
  },
  castMember: {
    flex: 1,
    gap: 6,
    alignItems: "center",
  },
  castName: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.neutral.textPrimary,
    textAlign: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    marginTop: 2,
  },
  badgeLabel: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
    color: colors.neutral.textSecondary,
    textAlign: "center",
    flexShrink: 1,
  },
  notice: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: colors.primary.indigoWash,
    borderRadius: radius.card,
    padding: 12,
  },
  noticeLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.primary.indigoDeep,
  },
  turn: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  turnName: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.neutral.textSecondary,
  },
  bubble: {
    backgroundColor: colors.neutral.card,
    borderRadius: radius.card,
    paddingHorizontal: 14,
    paddingVertical: 11,
    // Square off the corner nearest the avatar so the bubble points at whoever
    // is speaking, the way a speech tail would.
    borderTopLeftRadius: 4,
  },
  bubbleText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.bodyMd,
    lineHeight: lineHeight.bodyMd,
    color: colors.neutral.textPrimary,
  },
  typingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.card,
    borderTopLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.neutral.textSecondary,
  },
  remember: {
    backgroundColor: colors.primary.indigoWash,
    borderRadius: radius.card,
    padding: 14,
    gap: 6,
    marginTop: 4,
  },
  rememberHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  rememberTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.primary.indigoDeep,
  },
  rememberBody: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.bodyMd,
    lineHeight: lineHeight.bodyMd,
    color: colors.neutral.textPrimary,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.semantic.errorWash,
    borderRadius: radius.card,
    padding: 12,
  },
});
