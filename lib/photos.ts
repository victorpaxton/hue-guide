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

/** Stop ids contain a dot but no path separator, so they are safe as filenames. */
function fileNameFor(stopId: string): string {
  return `${stopId}.jpg`;
}

/**
 * Move a freshly captured photo into permanent storage.
 *
 * Returns the filename to persist — never a URI. Throws if the capture cannot
 * be moved, so the caller can leave the stamp photo-less rather than record a
 * photo that is not there.
 */
export function savePassportPhoto(stopId: string, capturedUri: string): string {
  const dir = passportDirectory();
  if (!dir.exists) dir.create({ intermediates: true });

  const name = fileNameFor(stopId);
  const target = new File(dir, name);
  if (target.exists) target.delete();

  new File(capturedUri).move(target);
  return name;
}

/**
 * Resolve a stored filename to a URI, or `undefined` if the file is gone.
 *
 * A miss is not an error: photos saved by an older build went to the cache
 * directory and may well have been purged, and the passport is designed to fall
 * back to the stop's own photograph rather than show an empty slot.
 */
export function passportPhotoUri(fileName: string | undefined): string | undefined {
  if (!fileName) return undefined;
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
