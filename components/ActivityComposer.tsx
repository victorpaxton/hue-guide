import { useRef, useState } from "react";
import { ActivityIndicator, Text, TextInput, View } from "react-native";

import { ActivityIcon, ActivitySheet } from "@/components/ActivityTools";
import { s } from "@/constants/strings";
import { colors } from "@/constants/theme";
import { ApiError, post } from "@/lib/accountApi";
import { preparePhoto } from "@/lib/preparePhoto";
import type { Lang } from "@/types/heritage";

interface ActivityComposerProps {
  lang: Lang;
  original?: { id: string; revision: number; headline: string | null; text: string; images: string[] };
  close: (published: boolean) => void;
}

export function ActivityComposer({ lang, close, original }: ActivityComposerProps) {
  const title = s(original ? "activityEdit" : "activityNew", lang);
  const [headline, setHeadline] = useState(original?.headline ?? "");
  const [text, setText] = useState(original?.text ?? "");
  const [images, setImages] = useState(original?.images ?? []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<
    "activityFailed" | "activityChangeFailed" | "activityInvalid" | "activityLimit"
  >();
  const picker = useRef<HTMLInputElement>(null);
  async function choose(files: File[]) {
    if (images.length + files.length > 10) {
      setError("activityLimit");
      return;
    }
    setBusy(true);
    setError(undefined);
    try {
      const next: string[] = [];
      for (const file of files) next.push(await preparePhoto(file));
      setImages([...images, ...next]);
    } catch {
      setError("activityInvalid");
    } finally {
      setBusy(false);
    }
  }
  const ready = !!headline.trim() && !!text.trim() && !busy;
  async function publish() {
    if (!ready) return;
    setBusy(true);
    setError(undefined);
    try {
      await post("activities", {
        action: original ? "edit" : "publish",
        id: original?.id,
        revision: original?.revision,
        headline,
        text,
        images: images.map((src) => {
          const index = original?.images.indexOf(src) ?? -1;
          return index < 0 ? src : index;
        }),
      });
      close(true);
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 413
          ? "activityInvalid"
          : original
            ? "activityChangeFailed"
            : "activityFailed",
      );
      setBusy(false);
    }
  }
  const cancel = () => {
    if (!busy) close(false);
  };
  const fontFamily = 'Georgia, "Times New Roman", serif';
  return (
    <ActivitySheet label={title} close={cancel}>
      <View className="flex-row items-center border-b border-border py-2">
        <ActivityIcon name="close" label={s("cancel", lang)} onPress={cancel} disabled={busy} />
        <Text className="h4 flex-1">{title}</Text>
        {busy && <ActivityIndicator color={colors.primary.indigo} />}
        <ActivityIcon
          name="images-outline"
          label={s("activityImage", lang)}
          disabled={busy || images.length >= 10}
          onPress={() => picker.current?.click()}
        />
        <ActivityIcon
          name={original ? "checkmark" : "paper-plane-outline"}
          label={s(original ? "activitySave" : "activitySubmit", lang)}
          disabled={!ready}
          onPress={publish}
        />
      </View>
      <input
        hidden
        multiple
        ref={picker}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (files.length) void choose(files);
        }}
      />
      <View className="gap-4 pt-5">
        <TextInput
          value={headline}
          onChangeText={setHeadline}
          editable={!busy}
          placeholder={s("activityHeadline", lang)}
          accessibilityLabel={s("activityHeadline", lang)}
          maxLength={160}
          style={{
            fontFamily,
            fontSize: 26,
            lineHeight: 38,
            fontWeight: "bold",
            color: colors.neutral.textPrimary,
          }}
        />
        <TextInput
          multiline
          value={text}
          onChangeText={setText}
          editable={!busy}
          maxLength={4000}
          placeholder={s("activityPrompt", lang)}
          accessibilityLabel={s("activityPrompt", lang)}
          style={{
            fontFamily,
            fontSize: 19,
            lineHeight: 31,
            minHeight: 200,
            color: colors.neutral.textPrimary,
          }}
        />
        <Text className="caption text-text-secondary">
          {images.length}/10 · {s("activityLimit", lang)}
        </Text>
        {error && <Text className="body-sm text-error">{s(error, lang)}</Text>}
        <View className="flex-row flex-wrap gap-2">
          {images.map((src, i) => (
            <View key={i} className="bg-surface">
              <img
                src={src}
                alt={s("activityPhotos", lang) + " " + (i + 1)}
                style={{ width: 92, height: 78, objectFit: "cover" }}
              />
              <View className="flex-row items-center justify-between pl-3">
                <Text className="caption">{i + 1}</Text>
                <ActivityIcon
                  name="close"
                  disabled={busy}
                  label={s("activityRemove", lang) + " " + (i + 1)}
                  onPress={() => {
                    setImages(images.filter((_, index) => index !== i));
                    setError(undefined);
                  }}
                />
              </View>
            </View>
          ))}
        </View>
        <Text className="caption text-text-secondary">{s("activityPrivacy", lang)}</Text>
      </View>
    </ActivitySheet>
  );
}
