import { Directory, File, Paths } from "expo-file-system";

/**
 * Passport souvenir photos.
 *
 * Two rules, both learned the hard way by the passport grid rendering blanks:
 *
 * **Documents, not cache.** `takePictureAsync` writes into the cache directory,
 * which the OS is free to purge whenever storage runs low. A souvenir the
 * visitor chose to keep has to outlive that, so the capture is moved out
 * immediately — the same reasoning as `lib/assets/paths.ts`.
 *
 * **Never persist an absolute URI.** The documents directory lives under a
 * container id that iOS regenerates when the app is reinstalled or updated, so
 * a `file:///.../Application/<uuid>/Documents/...` string saved to AsyncStorage
 * is a dead path on the next launch even though the file itself survived. The
 * store keeps only the bare filename and the URI is rebuilt from `Paths.document`
 * at render, which is exactly how the downloaded-media index avoids the same trap.
 */

function passportDirectory(): Directory {
  return new Directory(Paths.document, "passport");
}

// A new filename prevents the image cache from showing the previous capture.
export async function savePassportPhoto(
  stopId: string,
  capturedUri: string,
  previous?: string,
  consent?: "instant",
): Promise<string> {
  if (consent) throw new Error("Community submission requires the web app");
  const dir = passportDirectory();
  if (!dir.exists) dir.create({ intermediates: true });

  const name = `${stopId}-${Date.now()}.jpg`;
  await new File(capturedUri).move(new File(dir, name));
  if (previous && previous !== name) {
    try {
      new File(dir, previous).delete();
    } catch {
      // The replacement is already saved; a missing old file is harmless.
    }
  }
  return name;
}

/**
 * Resolve a stored filename to a URI, or `undefined` if the file is gone.
 *
 * A miss is not an error: photos saved by an older build went to the cache
 * directory and may well have been purged, and the passport is designed to fall
 * back to the stop's own photograph rather than show an empty slot.
 */
export async function passportPhotoUri(fileName: string): Promise<string | undefined> {
  try {
    const file = new File(passportDirectory(), fileName);
    return file.exists ? file.uri : undefined;
  } catch {
    return undefined;
  }
}

/** Called by Reset progress — the stamps are gone, so the souvenirs go too. */
export function deleteAllPassportPhotos(): void {
  try {
    const dir = passportDirectory();
    if (dir.exists) dir.delete();
  } catch {
    // Reclaiming space is best-effort; failing here must not block the reset.
  }
}
