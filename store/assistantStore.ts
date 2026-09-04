import { create } from "zustand";

import type { GuideTurn } from "@/lib/assistant";

/**
 * The assistant conversation, held for as long as the app is running.
 *
 * One thread, not one per stop. The chat used to be per-monument and grounded
 * in that monument's text, so a thread per stop was the only shape that made
 * sense; a single companion you carry around the city is a single conversation,
 * and splitting it would throw away context every time the visitor walked on.
 *
 * **Deliberately not persisted**, unlike `appStore`. Two concrete costs come
 * with writing this to disk: AsyncStorage grows without a ceiling, and every
 * stored turn is re-sent as context on every later question, so a thread from
 * three weeks ago would both cost tokens and invite the assistant to answer as
 * though it were still live. What this does buy is the thing that actually
 * irritates: leaving the chat and coming back no longer throws it away.
 */
interface AssistantState {
  turns: GuideTurn[];
  setTurns: (turns: GuideTurn[]) => void;
  clear: () => void;
}

export const useAssistantStore = create<AssistantState>()((set) => ({
  turns: [],
  setTurns: (turns) => set({ turns }),
  clear: () => set({ turns: [] }),
}));
