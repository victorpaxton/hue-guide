import type { Localized, QuizQuestion, Source, StoryCitation } from "@/types/heritage";

export const pair = (vi: string, en: string): Localized => ({ vi, en });

type Passage = Localized & { citations?: StoryCitation[] };

/** Each [] marks a visual citation at that exact point, in both languages. */
export function cited(vi: string, en: string, ...sources: Source[]): Passage {
  const viParts = vi.split("[]");
  const enParts = en.split("[]");
  if (viParts.length !== sources.length + 1 || enParts.length !== viParts.length) {
    throw new Error("Use one [] per source in each language");
  }
  const offset = { vi: 0, en: 0 };
  const citations = sources.map((source, index) => {
    offset.vi += viParts[index].length;
    offset.en += enParts[index].length;
    return { source, offset: { ...offset } };
  });
  return { ...pair(viParts.join(""), enParts.join("")), citations };
}

/** Narration and answer evidence share the same ordered bilingual passages. */
export function buildStory<Key extends string>(slug: string, passages: Record<Key, Passage>) {
  const story = pair("", "");
  const storyCitations: StoryCitation[] = [];
  const paragraphs: Passage[] = Object.values(passages);
  paragraphs.forEach((paragraph, index) => {
    if (index > 0) {
      story.vi += "\n\n";
      story.en += "\n\n";
    }
    for (const { offset, source } of paragraph.citations ?? []) {
      storyCitations.push({
        source,
        offset: { vi: story.vi.length + offset.vi, en: story.en.length + offset.en },
      });
    }
    story.vi += paragraph.vi;
    story.en += paragraph.en;
  });

  // Author the correct option first. The attempt builder shuffles all four.
  function question(
    category: NonNullable<QuizQuestion["category"]>,
    passage: Key,
    prompt: Localized,
    options: [Localized, Localized, Localized, Localized],
    why: Localized
  ): QuizQuestion {
    const { vi, en } = passages[passage];
    const evidence = pair(vi, en);
    return { id: `${slug}-${passage}`, category, prompt, options, correctIndex: 0, why, evidence, hint: evidence };
  }

  return { story, storyCitations, question };
}
