import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { NotFound } from "@/components/NotFound";
import { s } from "@/constants/strings";
import { colors, fontFamily, radius, shadow } from "@/constants/theme";
import { askGuide, hasApiKey, type GuideTurn } from "@/lib/claude";
import { getStop, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

export default function GuideScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);

  const [turns, setTurns] = useState<GuideTurn[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<"no-key" | "unreachable" | null>(null);
  const scroller = useRef<ScrollView>(null);

  // Without a key there is nothing to send, so say so once and shut the
  // composer rather than letting every message fail the same way.
  const keyMissing = !hasApiKey();

  const stop = getStop(id);
  if (!stop) return <NotFound what="stop" id={id} />;

  const send = async (question: string) => {
    const text = question.trim();
    if (!text || pending || keyMissing) return;

    const next: GuideTurn[] = [...turns, { role: "user", text }];
    setTurns(next);
    setDraft("");
    setError(null);
    setPending(true);

    const result = await askGuide(stop, lang, next);
    setPending(false);

    if (result.ok) setTurns([...next, { role: "assistant", text: result.text }]);
    else setError(result.reason);
  };

  const canSend = !keyMissing && !pending && draft.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={90}
    >
      <ScrollView
        ref={scroller}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scroller.current?.scrollToEnd({ animated: true })}
      >
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="sparkles" size={17} color={colors.primary.indigo} />
          </View>
          <View className="flex-1">
            <Text className="h4">{t(stop.name, lang)}</Text>
            <Text className="caption">{s("guideTitle", lang)}</Text>
          </View>
        </View>

        {keyMissing && (
          <View style={styles.notice}>
            <Ionicons name="key-outline" size={15} color={colors.neutral.textSecondary} />
            <Text className="caption flex-1">{s("guideNoKey", lang)}</Text>
          </View>
        )}

        {turns.length === 0 && !keyMissing && (
          <View className="gap-2">
            {stop.suggestedQuestions.map((question) => (
              <TouchableOpacity
                key={t(question, "en")}
                activeOpacity={0.85}
                onPress={() => send(t(question, lang))}
                style={styles.chip}
              >
                <Text className="body-sm flex-1">{t(question, lang)}</Text>
                <Ionicons name="arrow-forward" size={14} color={colors.primary.indigo} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {turns.map((turn, index) => (
          <View
            key={`${turn.role}-${index}`}
            style={[styles.bubble, turn.role === "user" ? styles.bubbleUser : styles.bubbleGuide]}
          >
            <Text style={turn.role === "user" ? styles.textUser : styles.textGuide}>
              {turn.text}
            </Text>
          </View>
        ))}

        {pending && (
          <View style={[styles.bubble, styles.bubbleGuide, styles.thinking]}>
            <ActivityIndicator size="small" color={colors.primary.indigo} />
            <Text className="caption">{s("thinking", lang)}</Text>
          </View>
        )}

        {error && (
          <View style={styles.notice}>
            <Ionicons name="cloud-offline-outline" size={15} color={colors.semantic.error} />
            <Text className="caption flex-1">
              {s(error === "no-key" ? "guideNoKey" : "guideOffline", lang)}
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.composer}>
        <TextInput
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
          <Ionicons name="arrow-up" size={20} color={colors.neutral.onDark} />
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
  // is what makes a thread readable at a glance without avatars on every line.
  bubbleUser: {
    alignSelf: "flex-end",
    backgroundColor: colors.primary.indigo,
    borderBottomRightRadius: 5,
  },
  bubbleGuide: {
    alignSelf: "flex-start",
    backgroundColor: colors.neutral.card,
    borderBottomLeftRadius: 5,
    ...shadow.card,
  },
  textUser: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 23,
    color: colors.neutral.onDark,
  },
  textGuide: {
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
    paddingTop: 10,
    paddingBottom: 16,
    backgroundColor: colors.neutral.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.neutral.border,
  },
  input: {
    flex: 1,
    maxHeight: 120,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.card,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontFamily: fontFamily.regular,
    fontSize: 14,
    color: colors.neutral.textPrimary,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.indigo,
  },
  sendDisabled: {
    backgroundColor: colors.neutral.border,
  },
});
