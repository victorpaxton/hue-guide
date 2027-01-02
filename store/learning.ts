import { ApiError, request } from "@/lib/accountApi";
import { cachePassport, forgetPassport, clearAccountReads } from "@/lib/accountCache";
import { communityImages } from "@/lib/mediaReads";
import { privatePhoto } from "@/lib/privatePhotoCache";
import { emptyBook, useAppStore } from "@/store/appStore";
import type { LearningEvent, Passport } from "@/types/community";

// Keep the outbox independent from the React tree so that route changes don't
// interrupt delivery. Rows are namespaced by account AND reset generation.
interface Outbox {
  owner: string;
  refreshed: number;
  refreshing?: Promise<void>;
  prefix: string;
  pending: LearningEvent[];
  timer?: ReturnType<typeof setTimeout>;
  sending: boolean;
  revision: number;
}
let active: Outbox | undefined;

function key(event: LearningEvent) {
  return event.id + "." + event.kind;
}
function cached(prefix: string) {
  const events: { time: number; event: LearningEvent }[] = [];
  try {
    for (const name of Object.keys(localStorage).filter((name) => name.startsWith(prefix))) {
      const entry = JSON.parse(localStorage.getItem(name) ?? "null") as {
        time: number;
        event: LearningEvent;
      } | null;
      if (entry?.event) events.push(entry);
    }
  } catch {
    /* Some browsers disable storage. Continue in memory. */
  }
  return events.sort((a, b) => a.time - b.time).map((item) => item.event);
}

function publish(box: Outbox, book: Passport, restored = false) {
  if (box !== active) return;
  if (!restored) {
    box.refreshed = Date.now();
    const previous = useAppStore.getState();
    if (previous.avatarId && previous.avatarId !== book.avatarId)
      void privatePhoto(previous.generation, "avatar:" + previous.avatarId, null).catch(() => undefined);
    cachePassport(box.owner, book);
  }
  const heard = new Set(book.listenedStopIds);
  for (const event of box.pending) if (event.kind === "listen") heard.add(event.story);
  useAppStore.setState({ ...book, listenedStopIds: [...heard], syncing: box.pending.length > 0 });
}

export function stopLearning() {
  clearTimeout(active?.timer);
  active = undefined;
  useAppStore.setState({ ...emptyBook, syncing: false, syncError: false });
}

export function loadBook(id: string, book: Passport, restored = false) {
  clearTimeout(active?.timer);
  const prefix = "hue.pending." + id + "." + book.generation + ".";
  active = { owner: id, refreshed: 0, prefix, pending: cached(prefix), sending: false, revision: 0 };
  publish(active, book, restored);
  void flush(active);
}

export function record(event: LearningEvent) {
  const box = active;
  if (!box) {
    // Guest practice only: never enqueue, persist or import an anonymous event.
    if (event.kind === "listen") {
      const { listenedStopIds } = useAppStore.getState();
      if (!listenedStopIds.includes(event.story))
        useAppStore.setState({ listenedStopIds: [...listenedStopIds, event.story] });
    }
    return;
  }
  box.pending.push(event);
  try {
    localStorage.setItem(box.prefix + key(event), JSON.stringify({ time: Date.now(), event }));
  } catch {
    /* Still sync to the server, even when storage is full. */
  }
  const { listenedStopIds } = useAppStore.getState();
  useAppStore.setState({
    syncing: true,
    ...(event.kind === "listen" && !listenedStopIds.includes(event.story)
      ? { listenedStopIds: [...listenedStopIds, event.story] }
      : {}),
  });
  void flush(box);
}

function forget(box: Outbox, count: number) {
  for (const event of box.pending.splice(0, count)) {
    try {
      localStorage.removeItem(box.prefix + key(event));
    } catch {
      /* Memory-only. */
    }
  }
}

async function flush(box: Outbox) {
  if (box !== active || box.sending || !box.pending.length) return;
  clearTimeout(box.timer);
  box.sending = true;
  const revision = box.revision;
  try {
    const { accepted, reason, book } = await request<{
      accepted: number;
      reason?: string;
      book: Passport;
    }>({
      action: "sync",
      generation: useAppStore.getState().generation,
      events: box.pending.slice(0, 24),
    });
    if (box !== active) return;
    const invalid = !!reason && reason !== "waiting";
    forget(box, accepted + (invalid ? 1 : 0));
    if (revision === box.revision) {
      box.revision++;
      publish(box, book);
    } else void refreshBook().catch(() => undefined);
    useAppStore.setState({ syncError: invalid, syncing: !!box.pending.length });
    if (box.pending.length) box.timer = setTimeout(() => flush(box), reason === "waiting" ? 5000 : 50);
  } catch (error) {
    if (active !== box) return;
    if (error instanceof ApiError && error.status === 409) {
      // A reset on another device invalidates the entire old generation.
      forget(box, box.pending.length);
      discardGeneration();
      window.location.reload();
      return;
    }
    box.timer = setTimeout(() => flush(box), 12000);
  } finally {
    box.sending = false;
  }
}

export function publishChange(book: Passport) {
  if (!active || book.generation !== useAppStore.getState().generation) return;
  active.revision++;
  communityImages.clear();
  publish(active, book);
}

export async function changeBook(action: string, fields: object = {}) {
  const box = active;
  if (!box) throw new Error("Signed out");
  const book = await request<Passport>({
    ...fields,
    action,
    generation: useAppStore.getState().generation,
  });
  if (box !== active) return;
  box.revision++;
  if (action === "reset") {
    forget(box, box.pending.length);
    discardGeneration();
    window.location.replace("/");
  } else publish(box, book);
}

function discardGeneration() {
  forgetPassport();
  clearAccountReads();
  if (typeof indexedDB !== "undefined")
    indexedDB.deleteDatabase("hue-private-" + useAppStore.getState().generation);
}

export async function refreshBook(onFocus = false) {
  const box = active;
  if (!box || box.pending.length) return;
  if (onFocus && Date.now() - box.refreshed < 60000) return;
  if (box.refreshing) return box.refreshing;
  const revision = box.revision;
  box.refreshing = request<Passport>({ action: "passport" })
    .then((book) => {
      if (box !== active || revision !== box.revision || box.pending.length) return;
      if (book.generation !== useAppStore.getState().generation) {
        discardGeneration();
        window.location.reload();
        return;
      }
      // A status refresh often returns exactly the same book. Avoid redrawing
      // every stamp, map and story for identical arrays and objects.
      const current = useAppStore.getState();
      const keys = Object.keys(book) as (keyof Passport)[];
      if (keys.every((key) => JSON.stringify(book[key]) === JSON.stringify(current[key]))) {
        box.refreshed = Date.now();
        cachePassport(box.owner, book);
      } else publish(box, book);
    })
    .finally(() => {
      box.refreshing = undefined;
    });
  return box.refreshing;
}
