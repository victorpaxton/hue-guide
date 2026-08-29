import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { colors, fontFamily, radius } from "@/constants/theme";

/**
 * `"selected"` says only "this is the one you picked" — no verdict.
 *
 * The story check withholds correctness until every question is answered, so it
 * needs a state that acknowledges the tap without leaking the answer. The
 * pre-story guess still uses `correct` / `wrong`, because there it is a hook
 * rather than a test and the payoff is immediate.
 */
export type OptionState = "idle" | "selected" | "correct" | "wrong";

interface QuizOptionProps {
  label: string;
  state: OptionState;
  onPress: () => void;
  disabled?: boolean;
  /** 0-based; rendered as A, B, C so an answer can be referred to out loud. */
  index?: number;
}

const LETTERS = "ABCDEFGH";

export function QuizOption({
  label,
  state,
  onPress,
  disabled = false,
  index,
}: QuizOptionProps) {
  const judged = state === "correct" || state === "wrong";
  const tint =
    state === "correct"
      ? colors.semantic.success
      : state === "wrong"
        ? colors.semantic.error
        : state === "selected"
          ? colors.primary.indigo
          : colors.neutral.textSecondary;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.option,
        state === "selected" && styles.selected,
        state === "correct" && styles.correct,
        state === "wrong" && styles.wrong,
      ]}
    >
      <View
        style={[
          styles.badge,
          state === "selected" && styles.badgeSelected,
          state === "correct" && styles.badgeCorrect,
          state === "wrong" && styles.badgeWrong,
        ]}
      >
        {judged ? (
          <Ionicons
            name={state === "correct" ? "checkmark" : "close"}
            size={15}
            color={colors.neutral.onDark}
          />
        ) : (
          <Text
            style={[styles.badgeLabel, state === "selected" && styles.badgeLabelSelected]}
          >
            {LETTERS[index ?? 0]}
          </Text>
        )}
      </View>

      <Text style={[styles.label, state !== "idle" && { color: tint }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.neutral.card,
    borderWidth: 1.5,
    borderColor: colors.neutral.border,
    borderRadius: radius.panel,
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  selected: {
    borderColor: colors.primary.indigo,
    backgroundColor: colors.primary.indigoWash,
  },
  correct: {
    borderColor: colors.semantic.success,
    backgroundColor: colors.semantic.successWash,
  },
  wrong: {
    borderColor: colors.semantic.error,
    backgroundColor: colors.semantic.errorWash,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.surface,
  },
  badgeSelected: {
    backgroundColor: colors.primary.indigo,
  },
  badgeCorrect: {
    backgroundColor: colors.semantic.success,
  },
  badgeWrong: {
    backgroundColor: colors.semantic.error,
  },
  badgeLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    color: colors.neutral.textSecondary,
  },
  badgeLabelSelected: {
    color: colors.neutral.onDark,
  },
  label: {
    flex: 1,
    fontFamily: fontFamily.medium,
    fontSize: 15,
    lineHeight: 24,
    color: colors.neutral.textPrimary,
  },
});
