import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { colors } from "@/constants/theme";
import { request } from "@/lib/accountApi";
import { readCache } from "@/lib/accountCache";
import { privatePhoto } from "@/lib/privatePhotoCache";
import { useAppStore } from "@/store/appStore";

const portraits = readCache<string>(2, 300000);

async function portrait(generation: string, avatarId: string) {
  const key = "avatar:" + avatarId;
  const saved = await privatePhoto(generation, key).catch(() => undefined);
  if (saved) return saved.text();
  const current = () =>
    useAppStore.getState().avatarId === avatarId && useAppStore.getState().generation === generation;
  if (!current()) throw new Error("Account changed");
  const { uri } = await request<{ uri: string }>({ action: "avatar", avatarId });
  if (current()) await privatePhoto(generation, key, new Blob([uri])).catch(() => undefined);
  return uri;
}

interface AccountAvatarProps {
  size: number;
  // Undefined uses the saved portrait; null previews removal.
  preview?: string | null;
}

export function AccountAvatar({ size, preview }: AccountAvatarProps) {
  const generation = useAppStore((state) => state.generation);
  const avatarId = useAppStore((state) => state.avatarId);
  const [photo, setPhoto] = useState<{ id: string; uri: string }>();
  useEffect(() => {
    if (!avatarId || preview !== undefined) return;
    let live = true;
    portraits
      .read(generation + ":" + avatarId, () => portrait(generation, avatarId))
      .then((uri) => {
        if (live) setPhoto({ id: avatarId, uri });
      })
      .catch(() => {}); // Keep the silhouette if the private photo is unavailable.
    return () => {
      live = false;
    };
  }, [avatarId, generation, preview]);
  const uri = preview !== undefined ? preview : photo && photo.id === avatarId ? photo.uri : null;
  return (
    <View
      className="items-center justify-center overflow-hidden bg-background"
      style={{ width: size, height: size, borderRadius: size / 2 }}
    >
      {uri ? (
        <Image source={{ uri }} cachePolicy="none" contentFit="cover" style={{ width: size, height: size }} />
      ) : (
        <Ionicons name="person" size={Math.round(size * 0.6)} color={colors.primary.indigo} />
      )}
    </View>
  );
}
