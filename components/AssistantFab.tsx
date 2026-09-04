import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { PressableScale } from "@/components/PressableScale";
import { s } from "@/constants/strings";
import { colors, fontFamily, motion, radius, shadow } from "@/constants/theme";
import { hasApiKey } from "@/lib/assistant";
import { useAppStore } from "@/store/appStore";

/**
 * Big enough to hit with a thumb while walking, small enough not to own the map.
 *
 * Exported because a screen that floats this over a scroll view has to pad that
 * scroll view by at least this much, or its last row hides underneath — the
 * same trap `tabScreenPadding` exists to close for the tab bar.
 */
export const ASSISTANT_FAB_SIZE = 54;

/** Bubble line height and vertical padding, at its two-line maximum. */
const BUBBLE_MAX_HEIGHT = 19 * 2 + 10 * 2;
const BUBBLE_GAP = 8;

/** The whole stack, for screens that have to clear it. */
export const ASSISTANT_FAB_STACK = ASSISTANT_FAB_SIZE + BUBBLE_GAP + BUBBLE_MAX_HEIGHT;

/**
 * The floating way into the assistant, with its invitation always showing.
 *
 * Solid indigo rather than a pale surface: it sits over a map and over
 * photographs, and a tinted wash would disappear against both. Indigo is the
 * app's one loud colour and this is an action, so it is the right spend — gold
 * would not be, since gold means a stamp and nothing else.
 *
 * The bubble lives here rather than at either mount site so both get it
 * identically, and so the button owns the one thing it says. Positioning is
 * still the parent's job — `(tabs)/_layout.tsx` stacks this above the mini
 * player, `index.tsx` places it against the screen edge — because three pieces
 * of floating furniture each guessing their own offsets is exactly how they
 * drift apart.
 */
export function AssistantFab() {
  const lang = useAppStore((state) => state.lang);

  // Without a key the chat cannot answer, so the invitation would lead to a
  // screen that only apologises. The button stays; the promise does not.
  const inviting = hasApiKey();

  const open = () => router.push("/assistant");

  return (
    <View style={styles.stack} pointerEvents="box-none">
      {inviting && (
        // `FadeInDown` starts 25pt *below* its resting place and rises into it,
        // despite the name — so the bubble grows up out of the button rather
        // than dropping onto it from nowhere.
        <Animated.View entering={FadeInDown.duration(motion.duration.base)}>
          <PressableScale onPress={open} scaleTo={0.96} style={styles.bubble}>
            <Text style={styles.bubbleText} numberOfLines={2}>
              {s("assistantGreeting", lang)}
            </Text>
          </PressableScale>
        </Animated.View>
      )}

      <PressableScale
        onPress={open}
        scaleTo={0.92}
        accessibilityLabel={s("assistantTitle", lang)}
        style={styles.button}
      >
        <MaterialCommunityIcons
          name="robot-happy-outline"
          size={26}
          color={colors.neutral.onDark}
        />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  // A column: the bubble sits on top of the button and the pair grows upward,
  // since both mount sites anchor this stack by its bottom edge.
  stack: {
    alignItems: "flex-end",
    gap: BUBBLE_GAP,
  },
  button: {
    width: ASSISTANT_FAB_SIZE,
    height: ASSISTANT_FAB_SIZE,
    borderRadius: ASSISTANT_FAB_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.indigo,
    ...shadow.floating,
  },
  bubble: {
    // Capped so a long invitation cannot run the button off the screen edge.
    maxWidth: 210,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.panel,
    // The same idiom the chat thread uses: the flattened corner points at
    // whoever is speaking, which here is the button below it.
    borderBottomRightRadius: 5,
    paddingHorizontal: 13,
    paddingVertical: 10,
    ...shadow.floating,
  },
  bubbleText: {
    fontFamily: fontFamily.medium,
    fontSize: 13,
    lineHeight: 19,
    color: colors.neutral.textPrimary,
  },
});
