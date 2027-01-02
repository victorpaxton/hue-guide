import { CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { NotFound } from "@/components/NotFound";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Souvenir } from "@/components/Souvenir";
import { s } from "@/constants/strings";
import { post } from "@/lib/accountApi";
import { publishChange } from "@/store/learning";
import type { Passport } from "@/types/community";
import { colors, radius } from "@/constants/theme";
import { getStop, t } from "@/lib/content";
import { savePassportPhoto } from "@/lib/photos";
import { preparePhoto } from "@/lib/preparePhoto";
import { useAppStore } from "@/store/appStore";

/**
 * The souvenir half of the stamp.
 *
 * The stamp itself is already earned by the time this screen opens, so every
 * path out of here — skip, deny, back — leaves the visitor's progress intact.
 */
export default function PhotoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);
  const stamp = useAppStore((state) => state.stamps[id]);
  const generation = useAppStore((state) => state.generation);
  const [taking, setTaking] = useState(false);
  const [confirm, setConfirm] = useState<"share" | "remove">();

  const [permission, requestPermission] = useCameraPermissions();
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const picker = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const camera = useRef<CameraView>(null);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const stop = getStop(id);
  if (!stop) return <NotFound what="stop" id={id} />;

  if (!stamp) return <Redirect href="/passport" />;
  const leave = () => (router.canGoBack() ? router.back() : router.replace("/passport"));
  const capture = async () => {
    setSaveFailed(false);
    setInvalid(false);
    try {
      const photo = await camera.current?.takePictureAsync({ imageType: "jpg", quality: 0.8 });
      if (photo) setPreview(photo.uri);
    } catch {
      setSaveFailed(true);
    }
  };

  const keep = async (submit: boolean) => {
    if (!preview || saving) return;
    setSaving(true);
    setSaveFailed(false);
    try {
      await savePassportPhoto(stop.id, preview, stamp.photoFile, submit ? "instant" : undefined);
      setTaking(false);
      setPreview(null);
    } catch {
      setSaveFailed(true);
    } finally {
      setSaving(false);
    }
  };

  async function change(action: "share" | "withdraw" | "remove") {
    if (saving || !stamp.photoFile) return;
    setSaving(true);
    setSaveFailed(false);
    try {
      const result = await post("souvenir", {
        action,
        generation,
        revision: stamp.photoFile.replace(/\.jpg$/, ""),
        consent: action === "share" ? "instant" : undefined,
      });
      publishChange((await result.json()) as Passport);
      setConfirm(undefined);
      if (action === "remove") leave();
    } catch {
      setSaveFailed(true);
    } finally {
      setSaving(false);
    }
  }

  if (stamp.photoFile && !taking) {
    const status = stamp.sharing;
    return (
      <ScrollView
        style={{ backgroundColor: colors.neutral.background }}
        contentContainerStyle={styles.saved}
        showsVerticalScrollIndicator={false}
      >
        <Text className="h2 text-center">{t(stop.name, lang)}</Text>
        <View style={styles.souvenir}>
          <Souvenir key={stamp.photoFile} file={stamp.photoFile} large />
        </View>
        <Text className="body-sm text-center">
          {s(
            status === "pending"
              ? "photoPending"
              : status === "approved"
                ? "photoApproved"
                : status === "rejected"
                  ? "photoRejected"
                  : "photoPrivate",
            lang,
          )}
        </Text>
        {saveFailed && <Text className="body-sm text-error">{s("uploadError", lang)}</Text>}
        {confirm ? (
          <>
            <Text className="body-sm">{s(confirm === "share" ? "instantConsent" : "removePhotoHint", lang)}</Text>
            <PrimaryButton
              disabled={saving}
              label={s(
                confirm === "share" ? "shareNow" : "deletePhoto",
                lang,
              )}
              onPress={() => change(confirm)}
            />
            <PrimaryButton
              disabled={saving}
              variant="ghost"
              label={s("cancel", lang)}
              onPress={() => setConfirm(undefined)}
            />
          </>
        ) : (
          <>
            {status === "private" && (
              <PrimaryButton
                icon="images-outline"
                disabled={saving}
                label={s("sharePhoto", lang)}
                onPress={() => setConfirm("share")}
              />
            )}
            {(status === "pending" || status === "approved") && (
              <PrimaryButton
                disabled={saving}
                label={s("withdrawPhoto", lang)}
                onPress={() => change("withdraw")}
              />
            )}
            <PrimaryButton
              disabled={saving}
              variant="outline"
              icon="images-outline"
              label={s("throughEyes", lang)}
              onPress={() => router.dismissTo(`/gallery/${stop.id}`)}
            />
            <PrimaryButton
              disabled={saving}
              variant="outline"
              label={s("retakePhoto", lang)}
              onPress={() => {
                setReady(false);
                setTaking(true);
              }}
            />
            <PrimaryButton
              disabled={saving}
              variant="outline"
              label={s("passportTitle", lang)}
              onPress={() => router.dismissTo("/passport")}
            />
            <PrimaryButton
              disabled={saving}
              variant="ghost"
              label={s("deletePhoto", lang)}
              onPress={() => setConfirm("remove")}
            />
          </>
        )}
      </ScrollView>
    );
  }

  if (preview) {
    return (
      <ScrollView className="flex-1 bg-background" contentContainerStyle={styles.saved}>
        <Text className="h3 text-center">{t(stop.name, lang)}</Text>
        <View style={styles.souvenir}>
          <Image source={{ uri: preview }} style={styles.fill} contentFit="contain" cachePolicy="none" />
        </View>
        {saveFailed && <Text className="body-sm text-error">{s("uploadError", lang)}</Text>}
        <View className="gap-3">
          <Text className="body-sm">{s("instantConsent", lang)}</Text>
          <PrimaryButton
            icon="paper-plane-outline"
            label={s("saveAndShare", lang)}
            onPress={() => keep(true)}
            disabled={saving}
          />
          <PrimaryButton
            label={s("privateSave", lang)}
            icon="lock-closed-outline"
            variant="outline"
            onPress={() => keep(false)}
            disabled={saving}
          />
          <PrimaryButton
            label={s("retakePhoto", lang)}
            variant="outline"
            disabled={saving}
            onPress={() => {
              setSaveFailed(false);
              setReady(false);
              setPreview(null);
            }}
          />
        </View>
      </ScrollView>
    );
  }

  const gallery = Platform.OS === "web" && (
    <>
      <input
        hidden
        ref={picker}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={async event => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (!file || processing) return;
          setProcessing(true);
          setInvalid(false);
          setSaveFailed(false);
          try {
            setPreview(await preparePhoto(file, 2000000));
          } catch {
            setInvalid(true);
          } finally {
            setProcessing(false);
          }
        }}
      />
      <PrimaryButton
        label={s(processing ? "pleaseWait" : "choosePhoto", lang)}
        icon="images-outline"
        variant="outline"
        disabled={processing}
        onPress={() => picker.current?.click()}
      />
      {invalid && <Text accessibilityLiveRegion="polite" className="body-sm text-error">{s("activityInvalid", lang)}</Text>}
    </>
  );

  if (!permission?.granted) {
    return (
      <View style={[styles.screen, styles.centre]}>
        {permission && <Text className="body-md text-center">{s("cameraDenied", lang)}</Text>}
        {!stamp.photoFile && <Text className="caption text-center">{s("stampKept", lang)}</Text>}
        <View className="w-full gap-3 mt-6">
          <PrimaryButton label={s("allowCamera", lang)} onPress={requestPermission} disabled={processing} />
          {gallery}
          <PrimaryButton label={s("skip", lang)} variant="ghost" onPress={leave} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text className="h3 text-center">{t(stop.name, lang)}</Text>
      <Text className="caption text-center">
        {s("instantChoice", lang)}
      </Text>
      <View style={styles.frame}>
        <CameraView
          ref={camera}
          style={styles.fill}
          facing="back"
          onCameraReady={() => setReady(true)}
        />
      </View>
      <View className="items-center gap-4">
        {saveFailed && <Text className="body-sm text-error">{s("uploadError", lang)}</Text>}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={s("takePhoto", lang)}
          activeOpacity={0.8}
          onPress={capture}
          disabled={!ready || processing}
          style={[styles.shutter, !ready && styles.shutterWaiting]}
        />
        {gallery}
        <TouchableOpacity activeOpacity={0.8} onPress={leave} hitSlop={8}>
          <Text className="caption">{s("skip", lang)}</Text>
        </TouchableOpacity>
        {!stamp.photoFile && <Text className="caption text-center">{s("stampKept", lang)}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  saved: { width: "100%", maxWidth: 520, alignSelf: "center", padding: 16, gap: 14, paddingBottom: 44 },
  souvenir: {
    width: "100%",
    aspectRatio: 4 / 3,
    borderRadius: radius.panel,
    overflow: "hidden",
    backgroundColor: colors.neutral.surface,
  },
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
    padding: 16,
    gap: 16,
  },
  centre: {
    alignItems: "center",
    justifyContent: "center",
  },
  frame: {
    flex: 1,
    borderRadius: radius.hero,
    overflow: "hidden",
    backgroundColor: colors.neutral.surface,
  },
  fill: {
    flex: 1,
  },
  // A ring rather than a filled disc: the classic camera shutter, and it
  // stays legible over whatever the viewfinder is showing behind it.
  shutter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary.indigo,
    borderWidth: 5,
    borderColor: colors.neutral.card,
    shadowColor: colors.neutral.textPrimary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  shutterWaiting: {
    opacity: 0.45,
  },
});
