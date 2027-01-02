import { readCache } from "@/lib/accountCache";

// Keep shared content out of persistent storage. Check the live gallery list
// on every visit so withdrawn or reported revisions are no longer offered.
export const communityImages = readCache<Blob>(8, 30000);
export const activityImages = readCache<{ images: string[] }>(3, 300000);
