import { post } from "@/lib/accountApi";
import { readCache } from "@/lib/accountCache";
import { privatePhoto } from "@/lib/privatePhotoCache";
import { useAppStore } from "@/store/appStore";
import { publishChange } from "@/store/learning";
import type { Passport } from "@/types/community";

const downloads = readCache<Blob | undefined>(12, 0);

export async function savePassportPhoto(
  stopId: string,
  capturedUri: string,
  previous?: string,
  consent?: "instant",
) {
  const generation = useAppStore.getState().generation;
  const bytes = await (await fetch(capturedUri)).blob();
  if (generation !== useAppStore.getState().generation) throw new Error("Account changed");
  const result = await post("souvenir", bytes, {
    "X-Hue-Story": stopId,
    ...(consent && { "X-Hue-Consent": consent }),
    "X-Hue-Generation": generation,
    ...(previous && { "X-Hue-Previous": previous.replace(/\.jpg$/, "") }),
  });
  const book = (await result.json()) as Passport;
  publishChange(book);
  if (previous) await privatePhoto(generation, previous, null).catch(() => undefined);
  return book.stamps[stopId].photoFile!;
}

export async function passportPhotoUri(name: string) {
  const generation = useAppStore.getState().generation;
  if (!generation || !Object.values(useAppStore.getState().stamps).some((stamp) => stamp.photoFile === name))
    return;
  const file = await downloads.read(generation + ":" + name, async () => {
    const stored = await privatePhoto(generation, name).catch(() => undefined);
    if (stored) return stored;
    if (generation !== useAppStore.getState().generation) return;
    const bytes = await (
      await post("souvenir", { action: "read", revision: name.replace(/\.jpg$/, "") })
    ).blob();
    if (generation !== useAppStore.getState().generation) return;
    await privatePhoto(generation, name, bytes).catch(() => undefined);
    return bytes;
  });
  if (!file) return;
  if (generation === useAppStore.getState().generation) return URL.createObjectURL(file);
}

export function deleteAllPassportPhotos() {
  const generation = useAppStore.getState().generation;
  if (generation) indexedDB.deleteDatabase("hue-private-" + generation);
}
