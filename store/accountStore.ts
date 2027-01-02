import { create } from "zustand";

import { authenticate, bindSession, request, type AuthResult } from "@/lib/accountApi";
import { cachedPassport, clearAccountReads, forgetPassport } from "@/lib/accountCache";
import { useAppStore } from "@/store/appStore";
import { useAssistantStore } from "@/store/assistantStore";
import { useDiscussionStore } from "@/store/discussionStore";
import { loadBook, refreshBook, stopLearning } from "@/store/learning";
import type { Member, Passport } from "@/types/community";

interface AccountState {
  member?: Member;
  checking: boolean;
  google: boolean;
  unavailable: boolean;
}
export const useAccount = create<AccountState>(() => ({
  checking: true,
  google: false,
  unavailable: false,
}));
let version = 0;

function clear() {
  version++;
  bindSession();
  clearAccountReads();
  forgetPassport();
  const { generation } = useAppStore.getState();
  if (generation && typeof indexedDB !== "undefined") indexedDB.deleteDatabase("hue-private-" + generation);
  stopLearning();
  useAccount.setState({ member: undefined, checking: false });
  useAppStore.setState({ activeRouteId: null, listenedStopIds: [], stamps: {}, locationMode: "sofa" });
  useAssistantStore.getState().clear();
  useDiscussionStore.getState().clear();
}

function notify() {
  if (process.env.EXPO_OS === "web") {
    try {
      localStorage.setItem("hue-session-change", String(Date.now()));
    } catch {
      /* Private browsing. */
    }
  }
}

export async function signOut() {
  await authenticate({ action: "logout" });
  clear();
  notify();
}

export async function signIn(fields: Parameters<typeof authenticate>[0]): Promise<AuthResult> {
  const ticket = ++version;
  const result = await authenticate(fields);
  if (ticket !== version) return {};
  const { member, google } = result;
  if (member) {
    clearAccountReads();
    bindSession(member, clear);
    // A cache hit never replaces the server's identity check.
    const snapshot = fields.action === "status" ? cachedPassport(member.id) : undefined;
    const book = snapshot ?? (await request<Passport>({ action: "passport" }));
    if (ticket !== version) return {};
    loadBook(member.id, book, !!snapshot);
    if (snapshot) void refreshBook().catch(() => undefined);
    useAccount.setState({ member, checking: false, unavailable: false });
    if (fields.action !== "status") notify();
  } else {
    if (fields.action === "status") forgetPassport();
    useAccount.setState({
      checking: false,
      google: google ?? useAccount.getState().google,
      unavailable: false,
    });
  }
  return result;
}

export function bootAccount() {
  let active = true;
  function restore() {
    useAccount.setState({ checking: true, unavailable: false });
    const pending = signIn({ action: "status" });
    const ticket = version;
    void pending.catch(() => {
      if (active && ticket === version) {
        bindSession();
        useAccount.setState({ checking: false, unavailable: true });
      }
    });
  }
  // Defer through the strict-mode setup/cleanup pair. OAuth verifiers are one-use.
  queueMicrotask(() => {
    if (active) restore();
  });
  function focused(event: Event) {
    const { member, unavailable, checking } = useAccount.getState();
    if (checking) return;
    if (unavailable) restore();
    else if (member && member.expires <= Date.now()) clear();
    else if (member) void refreshBook(event.type === "focus").catch(() => undefined);
  }
  function changed(event: StorageEvent) {
    if (event.key === "hue-session-change") {
      clear();
      restore();
    }
  }
  if (process.env.EXPO_OS === "web") {
    window.addEventListener("storage", changed);
    window.addEventListener("focus", focused);
    window.addEventListener("online", focused);
  }
  function resumed(event: PageTransitionEvent) {
    if (event.persisted) {
      clear();
      restore();
    }
  }
  if (process.env.EXPO_OS === "web") window.addEventListener("pageshow", resumed);
  const timer = setInterval(() => {
    const { member } = useAccount.getState();
    if (member && member.expires <= Date.now()) clear();
  }, 5000);
  return () => {
    active = false;
    clearInterval(timer);
    if (process.env.EXPO_OS === "web") window.removeEventListener("pageshow", resumed);
    if (process.env.EXPO_OS === "web") {
      window.removeEventListener("storage", changed);
      window.removeEventListener("focus", focused);
      window.removeEventListener("online", focused);
    }
  };
}
