// Expo Camera returns a data URL in browsers. Keep it out of the small
// localStorage quota shared by progress, language and other app settings.
const STORE = "photos";

function transaction(mode: IDBTransactionMode, run: (store: IDBObjectStore) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("hue-guide-passport", 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      try {
        const tx = db.transaction(STORE, mode);
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error);
        run(tx.objectStore(STORE));
      } catch (error) {
        reject(error);
      } finally {
        // close() waits for active transactions to finish.
        db.close();
      }
    };
  });
}

export async function savePassportPhoto(stopId: string, capturedUri: string, previous?: string): Promise<string> {
  const name = `${stopId}-${Date.now()}.jpg`;
  await transaction("readwrite", (store) => {
    store.put(capturedUri, name);
    if (previous && previous !== name) store.delete(previous);
  });
  return name;
}

export async function passportPhotoUri(name: string): Promise<string | undefined> {
  if (name.startsWith("data:image/")) return name;
  let uri: string | undefined;
  await transaction("readonly", (store) => {
    const request = store.get(name);
    request.onsuccess = () => {
      if (typeof request.result === "string") uri = request.result;
    };
  });
  return uri;
}

export function deleteAllPassportPhotos(): void {
  void transaction("readwrite", (store) => store.clear()).catch(() => {
    // Resetting progress must still work when browser storage is unavailable.
  });
}
