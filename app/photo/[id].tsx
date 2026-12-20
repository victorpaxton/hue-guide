import { CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { NotFound } from "@/components/NotFound";
import { PrimaryButton } from "@/components/PrimaryButton";
import { s } from "@/constants/strings";
import { colors, radius } from "@/constants/theme";
import { getStop, t } from "@/lib/content";
import { savePassportPhoto } from "@/lib/photos";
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
  const setPhoto = useAppStore((state) => state.setPhoto);

  const [permission, requestPermission] = useCameraPermissions();
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const camera = useRef<CameraView>(null);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const stop = getStop(id);
  if (!stop) return <NotFound what="stop" id={id} />;

  const capture = async () => {
    const photo = await camera.current?.takePictureAsync();
    if (photo) setPreview(photo.uri);
  };

  const keep = async () => {
    if (!preview || saving) return;
    const stamp = useAppStore.getState().stamps[stop.id];
    if (!stamp) return;
    setSaving(true);
    setSaveFailed(false);
    try {
      const file = await savePassportPhoto(stop.id, preview, stamp.photoFile);
      // A reset while the write was pending must not recreate an earned stamp.
      if (useAppStore.getState().stamps[stop.id] === stamp) setPhoto(stop.id, file);
    } catch {
      setSaveFailed(true);
      setSaving(false);
      return;
    }
    if (router.canGoBack()) router.back();
    else router.replace("/passport");
  };

  if (!permission) return <View style={styles.screen} />;

  if (!permission.granted) {
    return (
      <View style={[styles.screen, styles.centre]}>
        <Text className="body-md text-center">{s("cameraDenied", lang)}</Text>
        <View className="w-full gap-3 mt-6">
          <PrimaryButton label={s("allowCamera", lang)} onPress={requestPermission} />
          <PrimaryButton label={s("skip", lang)} variant="ghost" onPress={() => router.back()} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text className="h3 text-center">{t(stop.name, lang)}</Text>

      <View style={styles.frame}>
        {preview ? (
          <Image source={{ uri: preview }} style={styles.fill} contentFit="cover" />
        ) : (
          <CameraView
            ref={camera}
            style={styles.fill}
            facing="back"
            onCameraReady={() => setReady(true)}
          />
        )}
      </View>

      {preview ? (
        <View className="gap-3">
          {saveFailed && <Text className="body-sm text-error">{s("photoSaveFailed", lang)}</Text>}
          <PrimaryButton label={s("keepPhoto", lang)} onPress={keep} disabled={saving} />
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
      ) : (
        <View className="items-center gap-4">
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={capture}
            disabled={!ready}
            style={[styles.shutter, !ready && styles.shutterWaiting]}
          />
          <TouchableOpacity activeOpacity={0.8} onPress={() => router.back()} hitSlop={8}>
            <Text className="caption">{s("skip", lang)}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
    shadowColor: "#4A382C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  shutterWaiting: {
    opacity: 0.45,
  },
});
