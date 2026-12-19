import type { QuizQuestion } from "@/types/heritage";

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface Attempt {
  questions: QuizQuestion[];
  // Least recently seen first. Never grows beyond the size of the bank.
  history: string[];
}

export function drawAttempt(bank: readonly QuizQuestion[], history: string[] = []): Attempt {
  const pool = shuffle(bank);
  const selected: QuizQuestion[] = [];
  const categories = new Set<QuizQuestion["category"]>();
  while (pool.length && selected.length < 3) {
    const candidates = pool.filter((q) => !categories.has(q.category));
    const choices = candidates.length ? candidates : pool;
    const unseen = choices.filter((q) => !history.includes(q.id));
    // After a cycle, keep randomness but avoid the most recent round if possible.
    const fresh = choices.filter((q) => !history.slice(-3).includes(q.id));
    const pick = unseen[0] ?? fresh[0] ?? choices[0];
    selected.push(pick);
    categories.add(pick.category);
    pool.splice(pool.indexOf(pick), 1);
  }
  const ids = selected.map((q) => q.id);
  return {
    history: [...history.filter((id) => !ids.includes(id)), ...ids],
    questions: selected.map((q) => {
      const indices = shuffle(q.options.map((_, index) => index));
      return {
        ...q,
        options: indices.map((index) => q.options[index]),
        correctIndex: indices.indexOf(q.correctIndex),
      };
    }),
  };
}
