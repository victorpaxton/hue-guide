import { create } from "zustand";

import type { GuideTurn } from "@/lib/assistant";

/**
 * The assistant conversation, held for as long as the app is running.
 *
 * One thread across stops, kept in memory so visitors can return during
 * a walk. Only recent turns are used for follow-up questions.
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
