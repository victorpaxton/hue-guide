import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";

import { PrimaryButton } from "@/components/PrimaryButton";
import { QuizOption, type OptionState } from "@/components/QuizOption";
import { NotFound } from "@/components/NotFound";
import { s } from "@/constants/strings";
import { colors, fontFamily, gradients, motion, radius, shadow } from "@/constants/theme";
import { getStop, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

/**
 * The story check.
 *
 * Nothing is marked while the check is running. The visitor answers every
 * question without knowing how they are doing, and the whole verdict arrives at
 * the end. That stops the check from becoming a slot machine judged tap by tap,
 * and stops a first wrong answer from announcing that the rest no longer count.
 *
 * One attempt per stop, and every answer has to be right. A failed check is
 * final, so the failure is written to the store rather than held here: screen
 * state would make the rule cosmetic, since backing out and re-entering would
 * hand back the attempt that is supposed to be gone.
 *
 * Because nothing is explained inline any more, the outcome screen carries all
 * of it — every question, what was chosen, the right answer, the reason, and
 * where it was said. That review is now the only teaching in the flow, so it is
 * not optional decoration.
 */
export default function StoryCheckScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);
  const earnStamp = useAppStore((state) => state.earnStamp);
  const failCheck = useAppStore((state) => state.failCheck);
  const failedStopIds = useAppStore((state) => state.failedStopIds);
  const stamps = useAppStore((state) => state.stamps);

  const [index, setIndex] = useState(0);
  /** The current question's choice, changeable until it is committed. */
  const [picked, setPicked] = useState<number | null>(null);
  /** One committed entry per question already passed, in order. */
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<"passed" | "failed" | null>(null);

  const stop = getStop(id);
  if (!stop) return <NotFound what="stop" id={id} />;

  // Reached by deep link, by the back button, or by a second tap from the stop
  // screen. Whichever it was, a decided check does not reopen.
  const settled: "passed" | "failed" | null = stamps[stop.id]
    ? "passed"
    : failedStopIds.includes(stop.id)
      ? "failed"
      : result;

  const question = stop.quiz[index];
  const isLast = index === stop.quiz.length - 1;
  const correctCount = answers.filter((a, i) => a === stop.quiz[i].correctIndex).length;

  const advance = () => {
    if (picked === null) return;

    const committed = [...answers, picked];
    setAnswers(committed);

    if (!isLast) {
      setIndex(index + 1);
      setPicked(null);
      return;
    }

    if (committed.every((a, i) => a === stop.quiz[i].correctIndex)) {
      earnStamp(stop.id);
      setResult("passed");
    } else {
      failCheck(stop.id);
      setResult("failed");
    }
  };

  /**
   * Only ever "selected" — never a verdict.
   *
   * The choice stays changeable until the button commits it. That is not a
   * second attempt: nothing has been revealed, so changing your mind is
   * finishing the thought rather than being marked and trying again. It also
   * means a mis-tap is recoverable, which matters when the result is final.
   */
  const optionState = (optionIndex: number): OptionState =>
    picked === optionIndex ? "selected" : "idle";

  /** Every question, what was chosen, and why the answer is what it is. */
  const review = (
    <View className="gap-3 w-full">
      <Text className="h3">{s("reviewTitle", lang)}</Text>

      {stop.quiz.map((q, i) => {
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
                size={17}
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

            {!right && (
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
        style={styles.screen}
        contentContainerStyle={styles.outcome}
        showsVerticalScrollIndicator={false}
      >
        {passed ? (
          // The one moment in the app that is purely a reward, so it is the one
          // place the motion is allowed to overshoot.
          <Animated.View
            entering={ZoomIn.springify()
              .damping(motion.spring.pop.damping)
              .stiffness(motion.spring.pop.stiffness)}
            style={shadow.raised}
          >
            <LinearGradient
              colors={[...gradients.gold]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.medal}
            >
              <Ionicons name="ribbon" size={54} color={colors.neutral.onDark} />
            </LinearGradient>
          </Animated.View>
        ) : (
          <View style={[styles.medalEmpty, shadow.card]}>
            <Ionicons name="ribbon-outline" size={50} color={colors.neutral.textSecondary} />
          </View>
        )}

        <Animated.View entering={FadeInDown.delay(140).duration(motion.duration.base)}>
          <Text className="h1 text-center mt-6">
            {s(passed ? "checkPassed" : "checkFailed", lang)}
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
              {correctCount}/{stop.quiz.length}
            </Text>
          </View>
        )}

        {!passed && (
          <Text className="body-md text-text-secondary text-center mt-4">
            {s("checkFailedBody", lang)}
          </Text>
        )}

        {result !== null && <View style={styles.reviewWrap}>{review}</View>}

        <View className="w-full gap-3 mt-8">
          {passed && (
            <PrimaryButton
              label={s("takePhoto", lang)}
              icon="camera"
              onPress={() => router.push(`/photo/${stop.id}`)}
            />
          )}
          <PrimaryButton
            label={s("backToRoute", lang)}
            variant={passed ? "outline" : "solid"}
            // Not dismissAll: the first screen in the stack is Destinations, so
            // that would send someone who just earned a stamp back to the home
            // list rather than to the route they are walking.
            onPress={() => router.dismissTo("/route")}
          />
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View>
        {/* A dot per question, filled as each is committed. Uniformly indigo:
            colouring them by correctness would leak the result this whole
            screen is built to withhold. */}
        <View className="flex-row items-center gap-2">
          {stop.quiz.map((q, i) => (
            <View
              key={q.id}
              style={[
                styles.dot,
                (i < answers.length || i === index) && styles.dotFilled,
              ]}
            />
          ))}
          <Text className="caption ml-1">
            {s("questionOf", lang)} {index + 1}/{stop.quiz.length}
          </Text>
        </View>

        {/* An observation question is answered by looking at the building, not
            by remembering the story, and the visitor has to be told which kind
            they are facing or they will hunt through their memory for it. */}
        {question.kind === "observation" ? (
          <View style={styles.lookRow}>
            <Ionicons name="eye" size={15} color={colors.primary.indigo} />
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
        <Ionicons name="eye-off-outline" size={14} color={colors.neutral.textSecondary} />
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
