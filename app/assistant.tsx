import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { assistantStarters, s } from "@/constants/strings";
import { colors, fontFamily, radius, shadow } from "@/constants/theme";
import { askAssistant, type GuideTurn } from "@/lib/assistant";
import { getStop, t } from "@/lib/content";
import { hasGuideEndpoint, QUESTION_LIMIT } from "@/lib/guideApi";
import { useAppStore } from "@/store/appStore";
import { useAssistantStore } from "@/store/assistantStore";

/**
 * The composer's own breathing room, and its floor.
 *
 * On a phone with a home indicator the safe-area inset is larger than this and
 * wins; on a home-button phone there is no inset at all, and without a floor
 * the composer would sit flat on the screen edge.
 */
const COMPOSER_PAD = 12;

/** One thread across destinations; resolve "here" only from a known stop. */
export default function AssistantScreen() {
  const { stopId } = useLocalSearchParams<{ stopId?: string }>();
  const lang = useAppStore((state) => state.lang);
  const stop = stopId ? getStop(stopId) : undefined;
  const place = stop ? t(stop.name, lang) : undefined;

  // Held in a store rather than in screen state so leaving the chat and coming
  // back does not throw the conversation away. Memory only — see the note in
  // `store/assistantStore.ts` on why this is not persisted.
  const turns = useAssistantStore((state) => state.turns);
  const setTurns = useAssistantStore((state) => state.setTurns);
  const clear = useAssistantStore((state) => state.clear);

  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<"no-key" | "unreachable" | null>(null);
  const scroller = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();

  /**
   * How much of the screen sits above this view — the navigation header.
   *
   * `KeyboardAvoidingView` measures from the top of the window, so it has to be
   * told what it is nested under or it pads by too little and leaves the
   * composer behind the keyboard. This was hard-coded to 90, which is a 44pt
   * bar plus a guess at the status bar: right on nothing in particular, and
   * short by up to 15pt on a Dynamic Island phone.
   */
  const headerHeight = useHeaderHeight();

  /**
   * Whether the keyboard is covering the bottom of the screen.
   *
   * The composer sits on the screen's own bottom edge, so it owes the home
   * indicator clearance — but only while the keyboard is down. With the
   * keyboard up that strip belongs to the keyboard, and paying the inset as
   * well leaves the composer floating above it on a visible gap.
   */
  const [keyboardUp, setKeyboardUp] = useState(false);

  useEffect(() => {
    // iOS fires `will` in step with its own animation, so the padding changes
    // with the keyboard rather than snapping after it. Android only has `did`.
    const shown = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      () => setKeyboardUp(true)
    );
    const hidden = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => setKeyboardUp(false)
    );
    return () => {
      shown.remove();
      hidden.remove();
    };
  }, []);

  const keyMissing = !hasGuideEndpoint();

  const send = async (question: string) => {
    const text = question.trim();
    if (!text || pending || keyMissing) return;

    const next: GuideTurn[] = [...turns, { role: "user", text }];
    setTurns(next);
    setDraft("");
    setError(null);
    setPending(true);

    const sent = useAssistantStore.getState().turns;
    const result = await askAssistant(lang, next, stop?.id);
    if (sent !== useAssistantStore.getState().turns) return;
    setPending(false);

    if (result.ok) setTurns([...next, { role: "assistant", text: result.text }]);
    else setError(result.reason);
  };

  const canSend = !keyMissing && !pending && draft.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      /**
       * `padding` on Android too, not just iOS.
       *
       * Android used to be left on `undefined`, trusting the system to shrink
       * the window under `adjustResize`. Edge-to-edge — on by default since SDK 54
       * — ends that: the app draws behind the system bars, the window no longer
       * resizes for the IME, and an inert KeyboardAvoidingView leaves the
       * composer underneath the keyboard.
       */
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        ref={scroller}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        // Without this the first tap on a starter question only dismisses the
        // keyboard, so the chip reads as broken and has to be tapped twice.
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scroller.current?.scrollToEnd({ animated: true })}
      >
        <View style={styles.header}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons
              name="robot-outline"
              size={16}
              color={colors.primary.indigo}
            />
          </View>
          <View className="flex-1">
            <Text className="h4">{s("assistantTitle", lang)}</Text>
            {/* Where the visitor is, when they came from a stop — the only
                thing that screen hands over. */}
            {place ? <Text className="caption">{place}</Text> : null}
          </View>

          {turns.length > 0 && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={clear}
              hitSlop={10}
              accessibilityLabel={s("clearChat", lang)}
            >
              <Ionicons
                name="trash-outline"
                size={14}
                color={colors.neutral.textSecondary}
              />
            </TouchableOpacity>
          )}
        </View>

        {keyMissing && (
          <View style={styles.notice}>
            <Ionicons name="key-outline" size={13} color={colors.neutral.textSecondary} />
            <Text className="caption flex-1">{s("assistantNoKey", lang)}</Text>
          </View>
        )}

        {turns.length === 0 && !keyMissing && (
          <View className="gap-2">
            <View style={styles.notice}>
              <Ionicons
                name="information-circle-outline"
                size={13}
                color={colors.primary.indigo}
              />
              <Text className="caption flex-1">{s("assistantIntro", lang)}</Text>
            </View>

            {assistantStarters.map((question) => (
              <TouchableOpacity
                key={t(question, "en")}
                activeOpacity={0.85}
                onPress={() => send(t(question, lang))}
                style={styles.chip}
              >
                <Text className="body-sm flex-1">{t(question, lang)}</Text>
                <Ionicons name="arrow-forward" size={12} color={colors.primary.indigo} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {turns.map((turn, index) => (
          <View
            key={`${turn.role}-${index}`}
            style={[
              styles.bubble,
              turn.role === "user" ? styles.bubbleUser : styles.bubbleAssistant,
            ]}
          >
            {/* Only the assistant is named. Marking your own messages tells you
                nothing you did not just type. */}
            {turn.role === "assistant" && (
              <View style={styles.assistantTag}>
                <MaterialCommunityIcons
                  name="robot-outline"
                  size={12}
                  color={colors.primary.indigo}
                />
                <Text style={styles.assistantTagLabel}>{s("assistantLabel", lang)}</Text>
              </View>
            )}
            <Text style={turn.role === "user" ? styles.textUser : styles.textAssistant}>
              {turn.text}
            </Text>
          </View>
        ))}

        {pending && (
          <View style={[styles.bubble, styles.bubbleAssistant, styles.thinking]}>
            <ActivityIndicator size="small" color={colors.primary.indigo} />
            <Text className="caption">{s("thinking", lang)}</Text>
          </View>
        )}

        {error && (
          <View style={styles.notice}>
            <Ionicons name="cloud-offline-outline" size={13} color={colors.semantic.error} />
            <Text className="caption flex-1">
              {s(error === "no-key" ? "assistantNoKey" : "assistantOffline", lang)}
            </Text>
          </View>
        )}
      </ScrollView>

      <View
        style={[
          styles.composer,
          // Applied here rather than in the stylesheet: the safe-area inset is
          // a runtime value, and it is owed only when the keyboard is not
          // already covering that strip.
          { paddingBottom: keyboardUp ? COMPOSER_PAD : Math.max(insets.bottom, COMPOSER_PAD) },
        ]}
      >
        <TextInput
          maxLength={QUESTION_LIMIT}
          value={draft}
          onChangeText={setDraft}
          placeholder={s("askPlaceholder", lang)}
          placeholderTextColor={colors.neutral.textSecondary}
          style={styles.input}
          onSubmitEditing={() => send(draft)}
          returnKeyType="send"
          editable={!keyMissing && !pending}
        />
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => send(draft)}
          disabled={!canSend}
          accessibilityLabel={s("send", lang)}
          style={[styles.send, !canSend && styles.sendDisabled]}
        >
          <Ionicons name="arrow-up" size={16} color={colors.neutral.onDark} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.panel,
    padding: 12,
    ...shadow.card,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.indigoWash,
  },
  notice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.control,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.neutral.card,
    borderWidth: 1.5,
    borderColor: colors.neutral.border,
    borderRadius: radius.panel,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  bubble: {
    borderRadius: radius.panel,
    paddingHorizontal: 14,
    paddingVertical: 11,
    maxWidth: "88%",
  },
  // Asymmetric corners: the flattened corner points at whoever said it, which
  // is what carries the thread at a glance — no avatar column, so a reply keeps
  // the full bubble width for text rather than losing an indent to a portrait.
  bubbleUser: {
    alignSelf: "flex-end",
    backgroundColor: colors.primary.indigo,
    borderBottomRightRadius: 5,
  },
  bubbleAssistant: {
    alignSelf: "flex-start",
    backgroundColor: colors.neutral.card,
    borderBottomLeftRadius: 5,
    ...shadow.card,
  },
  // The same robot mark as the header avatar and the floating button, so all
  // three name the assistant the same way.
  assistantTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 5,
  },
  // The overline treatment used elsewhere for a label above a block, in indigo
  // rather than the usual grey: this is the assistant's mark, not a section
  // header.
  assistantTagLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: colors.primary.indigo,
  },
  textUser: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 23,
    color: colors.neutral.onDark,
  },
  textAssistant: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 23,
    color: colors.neutral.textPrimary,
  },
  thinking: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
    // paddingBottom is applied at the call site: it depends on the safe-area
    // inset and on whether the keyboard is up.
    backgroundColor: colors.neutral.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.neutral.border,
  },
  input: {
    flex: 1,
    // Matches the send button beside it, so the two read as one control rather
    // than a tall button next to a short field.
    minHeight: 48,
    maxHeight: 120,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.card,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: colors.neutral.textPrimary,
  },
  send: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.indigo,
  },
  sendDisabled: {
    backgroundColor: colors.neutral.border,
  },
});
