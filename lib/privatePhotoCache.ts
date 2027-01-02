// Only cache the owner's own thumbnails, never community images. Leave the
// original anonymous IndexedDB store untouched. A reset changes the namespace.
export function privatePhoto(generation: string, key: string, file?: Blob | null): Promise<Blob | undefined> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("hue-private-" + generation, 1);
    open.onupgradeneeded = () => open.result.createObjectStore("photos");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction("photos", file === undefined ? "readonly" : "readwrite");
      const store = tx.objectStore("photos");
      const query = file === undefined ? store.get(key) : file ? store.put(file, key) : store.delete(key);
      tx.oncomplete = () => resolve(query.result instanceof Blob ? query.result : undefined);
      tx.onabort = () => reject(tx.error);
      db.close();
    };
  });
}
