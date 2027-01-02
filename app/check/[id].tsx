import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, Keyframe, useReducedMotion } from "react-native-reanimated";

import { Community } from "@/components/Community";
import { useNarration } from "@/components/NarrationProvider";
import { NotFound } from "@/components/NotFound";
import { PrimaryButton } from "@/components/PrimaryButton";
import { QuizOption, type OptionState } from "@/components/QuizOption";
import { s } from "@/constants/strings";
import { colors, fontFamily, gradients, motion, radius, shadow } from "@/constants/theme";
import { getCollection, getStop, t } from "@/lib/content";
import { drawAttempt } from "@/lib/storyCheck";
import { canEarnStamp, useAppStore } from "@/store/appStore";
import { AccountGate } from "@/components/AccountGate";
import { useAccount } from "@/store/accountStore";
import { record } from "@/store/learning";
import type { GuideStory } from "@/types/heritage";

// A quick downward press leaves the seal at rest, like ink on paper.
const stampPress = new Keyframe({
  0: { opacity: 0, transform: [{ scale: 1.38 }, { rotate: "-8deg" }] },
  60: { opacity: 1, transform: [{ scale: 0.94 }, { rotate: "-2deg" }] },
  100: { opacity: 1, transform: [{ scale: 1 }, { rotate: "0deg" }] },
}).duration(360);

export default function StoryCheckScreen() {
  const { id, earn } = useLocalSearchParams<{ id: string; earn?: string }>();
  const stop = getStop(id);
  const unlocked = useAppStore((state) =>
    Boolean(state.stamps[id]) || canEarnStamp(state.listenedStopIds, state.locationMode, id)
  );
  if (!stop) return <NotFound what="stop" id={id} />;
  if (earn === "1") return <AccountGate><Redirect href={`/stop/${stop.id}`} /></AccountGate>;
  if (!unlocked) return <Redirect href={`/stop/${stop.id}`} />;
  return <StoryCheck key={stop.id} stop={stop} />;
}

interface StoryCheckProps {
  stop: GuideStory;
}

function StoryCheck({ stop }: StoryCheckProps) {
  const lang = useAppStore((state) => state.lang);
  const { from } = useLocalSearchParams<{ from?: string }>();
  const fromTour = from === "tour" && router.canGoBack();
  const standalone = Boolean(getCollection(stop.id));
  const guest = useAccount(state => !state.member);
  const syncError = useAppStore((state) => state.syncError);
  const stamp = useAppStore((state) => state.stamps[stop.id]);
  const stamped = Boolean(stamp);
  const narration = useNarration();
  const reduced = useReducedMotion();
  const [attempt, setAttempt] = useState(() => drawAttempt(stop.quiz));
  const { questions } = attempt;

  const [index, setIndex] = useState(0);
  /** The current question's choice, changeable until it is committed. */
  const [picked, setPicked] = useState<number | null>(null);
  /** One committed entry per question already passed, in order. */
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<"passed" | "failed" | null>(null);

  const settled = result;
  const question = questions[index];
  const isLast = index === questions.length - 1;
  const correctCount = answers.filter((a, i) => a === questions[i].correctIndex).length;

  const retry = () => {
    setAttempt(drawAttempt(stop.quiz, attempt.history));
    setAnswers([]);
    setPicked(null);
    setIndex(0);
    setResult(null);
  };

  const advance = () => {
    if (picked === null) return;

    const committed = [...answers, picked];
    setAnswers(committed);

    if (!isLast) {
      setIndex(index + 1);
      setPicked(null);
      return;
    }

    if (!guest) record({kind:"quiz",id:crypto.randomUUID(),story:stop.id,answers:questions.map((q,i)=>({
      question:q.id,
      // drawAttempt shuffles references; send original bank indices, never a score.
      option:stop.quiz.find(original=>original.id===q.id)!.options.indexOf(q.options[committed[i]]),
    }))});
    if (committed.every((a, i) => a === questions[i].correctIndex)) {
      setResult("passed");
    } else {
      setResult("failed");
    }
  };

  const optionState = (optionIndex: number): OptionState =>
    picked === optionIndex ? "selected" : "idle";

  /** Every question, what was chosen, and why the answer is what it is. */
  const review = (
    <View className="gap-3 w-full">
      <Text className="h3">{s("reviewTitle", lang)}</Text>

      {questions.map((q, i) => {
        const given = answers[i];
        const right = given === q.correctIndex;

        return (
          <Animated.View
            key={q.id}
            entering={FadeInDown.delay(200 + i * motion.stagger).duration(motion.duration.base)}
            style={[styles.review, right ? styles.reviewRight : styles.reviewWrong]}
          >
            <View className="flex-row items-center gap-2">
              <Ionicons
                name={right ? "checkmark-circle" : "close-circle"}
                size={14}
                color={right ? colors.semantic.success : colors.semantic.error}
              />
              <Text
                style={[
                  styles.reviewVerdict,
                  { color: right ? colors.semantic.success : colors.semantic.error },
                ]}
              >
                {s(right ? "answerCorrect" : "answerWrong", lang)}
              </Text>
            </View>

            <Text className="body-sm mt-2">{t(q.prompt, lang)}</Text>

            <View style={styles.reviewRow}>
              <Text style={styles.reviewLabel}>{s("yourAnswer", lang)}</Text>
              <Text style={styles.reviewValue}>
                {given === undefined ? "—" : t(q.options[given], lang)}
              </Text>
            </View>

            {!right && (
              <View style={styles.reviewRow}>
                <Text style={styles.reviewLabel}>{s("correctAnswer", lang)}</Text>
                <Text style={[styles.reviewValue, { color: colors.semantic.success }]}>
                  {t(q.options[q.correctIndex], lang)}
                </Text>
              </View>
            )}

            {q.why && <Text className="body-sm mt-2">{t(q.why, lang)}</Text>}

            {q.evidence ? (
              <View style={styles.hintBlock}>
                <Text style={styles.hintLabel}>{s("excerpt", lang)}</Text>
                <Text className="body-sm mt-1">“{t(q.evidence, lang)}”</Text>
              </View>
            ) : !right && (
              <View style={styles.hintBlock}>
                <Text style={styles.hintLabel}>{s("whereToFind", lang)}</Text>
                <Text className="body-sm mt-1">{t(q.hint, lang)}</Text>
              </View>
            )}
          </Animated.View>
        );
      })}
    </View>
  );

  if (settled !== null) {
    const passed = settled === "passed";

    return (
      <ScrollView
        key="result"
        style={styles.screen}
        contentContainerStyle={styles.outcome}
        showsVerticalScrollIndicator={false}
      >
        {passed ? (
          <Animated.View
            entering={reduced || result !== "passed" ? undefined : stampPress}
            style={shadow.raised}
          >
            <LinearGradient
              colors={[...gradients.gold]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.medal}
            >
              <Ionicons name={guest ? "checkmark" : "ribbon"} size={44} color={colors.neutral.onDark} />
            </LinearGradient>
          </Animated.View>
        ) : (
          <View style={[styles.medalEmpty, shadow.card]}>
            <Ionicons name="ribbon-outline" size={40} color={colors.neutral.textSecondary} />
          </View>
        )}

        <Animated.View entering={FadeInDown.delay(140).duration(motion.duration.base)}>
          <Text className="h1 text-center mt-6">
            {s(guest
              ? passed ? "practicePassed" : "practiceFailed"
              : passed ? stamped ? "checkPassed" : syncError ? "replaySync" : "pendingStamp" : "checkFailed", lang)}
          </Text>
          <Text className="body-md text-text-secondary text-center mt-1">
            {t(stop.name, lang)}
          </Text>
        </Animated.View>

        {/* Only meaningful for the run that just happened. Re-opening a settled
            check has no answers behind it, so the score and the review are
            omitted rather than shown as a misleading zero. */}
        {result !== null && (
          <View style={styles.scoreChip}>
            <Text style={styles.scoreLabel}>{s("answersCorrect", lang)}</Text>
            <Text style={styles.scoreValue}>
              {correctCount}/{questions.length}
            </Text>
          </View>
        )}

        {guest && passed && (
          <View className="w-full gap-3 mt-4">
            <Text className="body-sm text-center">{s("practiceReplay", lang)}</Text>
            <PrimaryButton
              label={s("signInForStamp", lang)}
              onPress={() => router.push({ pathname: "/check/[id]", params: { id: stop.id, earn: "1" } })}
            />
          </View>
        )}
        {!guest && !passed && (
          <Text className="body-md text-text-secondary text-center mt-4">
            {s("checkFailedBody", lang)}
          </Text>
        )}

        {result !== null && <View style={styles.reviewWrap}>{review}</View>}

        <View className="w-full gap-3 mt-8">
          {!passed && (
            <>
              <PrimaryButton label={s("retry", lang)} icon="refresh" onPress={retry} />
              <PrimaryButton
                label={s("listenAgain", lang)}
                icon="headset-outline"
                variant="outline"
                onPress={() => {
                  narration.playStop(stop.id, true);
                  if (fromTour) router.back();
                  else router.dismissTo(`/stop/${stop.id}`);
                }}
              />
            </>
          )}
          {passed && stamped && (
            <PrimaryButton
              label={s(stamp?.photoFile ? "myPhoto" : "addSouvenir", lang)}
              icon="camera"
              onPress={() => router.push(`/photo/${stop.id}`)}
            />
          )}
          {passed && stamped && !stamp?.photoFile && <Text className="caption text-center">{s("stampKept", lang)}</Text>}
          {stamped && <Community story={stop.id} />}
          <PrimaryButton
            label={s(fromTour ? "backToTour" : standalone ? "backToExplore" : "backToRoute", lang)}
            variant="ghost"
            // A standalone story has no walking route. Keep the selected topic on return.
            onPress={() => fromTour ? router.back() : router.dismissTo(standalone ? "/" : "/route")}
          />
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      key={question.id}
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View>
        {guest && <Text className="body-sm text-indigo mb-3">{s("practiceNotice", lang)}</Text>}
        {/* A dot per question, filled as each is committed. Uniformly indigo:
            colouring them by correctness would leak the result this whole
            screen is built to withhold. */}
        <View className="flex-row items-center gap-2">
          {questions.map((q, i) => (
            <View
              key={q.id}
              style={[
                styles.dot,
                (i < answers.length || i === index) && styles.dotFilled,
              ]}
            />
          ))}
          <Text className="caption ml-1">
            {s("questionOf", lang)} {index + 1}/{questions.length}
          </Text>
        </View>

        {/* An observation question is answered by looking at the building, not
            by remembering the story, and the visitor has to be told which kind
            they are facing or they will hunt through their memory for it. */}
        {question.kind === "observation" ? (
          <View style={styles.lookRow}>
            <Ionicons name="eye" size={13} color={colors.primary.indigo} />
            <Text style={styles.lookLabel}>{s("lookAround", lang)}</Text>
          </View>
        ) : (
          <Text className="overline mt-4">{t(stop.name, lang)}</Text>
        )}
        <Text className="h2 mt-1">{t(question.prompt, lang)}</Text>
      </View>

      <View className="gap-3">
        {question.options.map((option, optionIndex) => (
          <QuizOption
            key={t(option, "en")}
            label={t(option, lang)}
            index={optionIndex}
            state={optionState(optionIndex)}
            onPress={() => setPicked(optionIndex)}
          />
        ))}
      </View>

      {/* Says plainly that nothing is being marked yet. Without it, silence
          after a tap reads as the app having failed to register it. */}
      <View style={styles.lockedNote}>
        <Ionicons name="eye-off-outline" size={12} color={colors.neutral.textSecondary} />
        <Text className="caption flex-1">{s("answerLocked", lang)}</Text>
      </View>

      <PrimaryButton
        label={isLast ? s("finish", lang) : s("next", lang)}
        icon={isLast ? "flag" : "arrow-forward"}
        onPress={advance}
        disabled={picked === null}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  outcome: {
    alignItems: "center",
    padding: 24,
    paddingTop: 56,
    paddingBottom: 56,
  },
  medal: {
    width: 116,
    height: 116,
    borderRadius: 58,
    alignItems: "center",
    justifyContent: "center",
  },
  medalEmpty: {
    width: 116,
    height: 116,
    borderRadius: 58,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.surface,
  },
  scoreChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  scoreLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    color: colors.neutral.textSecondary,
  },
  scoreValue: {
    fontFamily: fontFamily.bold,
    fontSize: 14,
    color: colors.neutral.textPrimary,
  },
  reviewWrap: {
    width: "100%",
    marginTop: 28,
  },
  review: {
    borderRadius: radius.panel,
    padding: 14,
  },
  reviewRight: {
    backgroundColor: colors.semantic.successWash,
  },
  reviewWrong: {
    backgroundColor: colors.semantic.errorWash,
  },
  reviewVerdict: {
    fontFamily: fontFamily.semiBold,
    fontSize: 13,
  },
  reviewRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  reviewLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 19,
    color: colors.neutral.textSecondary,
    width: 86,
  },
  reviewValue: {
    flex: 1,
    fontFamily: fontFamily.semiBold,
    fontSize: 13,
    lineHeight: 19,
    color: colors.neutral.textPrimary,
  },
  content: {
    padding: 16,
    gap: 24,
    paddingBottom: 56,
  },
  dot: {
    width: 22,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.neutral.border,
  },
  dotFilled: {
    backgroundColor: colors.primary.indigo,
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
  hintBlock: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.neutral.border,
  },
  hintLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: colors.neutral.textSecondary,
  },
  lookRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    marginTop: 16,
    backgroundColor: colors.primary.indigoWash,
    borderRadius: radius.pill,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  lookLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 11,
    letterSpacing: 0.4,
    textTransform: "uppercase",
    color: colors.primary.indigo,
  },
});
