import type { Localized, QuizQuestion } from "@/types/heritage";

export const pair = (vi: string, en: string): Localized => ({ vi, en });

/** Narration and answer evidence share the same ordered bilingual passages. */
export function buildStory<Key extends string>(slug: string, passages: Record<Key, Localized>) {
  const paragraphs: Localized[] = Object.values(passages);
  const story = pair(
    paragraphs.map((p) => p.vi).join("\n\n"),
    paragraphs.map((p) => p.en).join("\n\n")
  );

  // Author the correct option first. The attempt builder shuffles all four.
  function question(
    category: NonNullable<QuizQuestion["category"]>,
    passage: Key,
    prompt: Localized,
    options: [Localized, Localized, Localized, Localized],
    why: Localized
  ): QuizQuestion {
    const evidence = passages[passage];
    return { id: `${slug}-${passage}`, category, prompt, options, correctIndex: 0, why, evidence, hint: evidence };
  }

  return { story, question };
}
