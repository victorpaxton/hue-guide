import type { GuideStory, Localized, QuizQuestion, Route, Source, Stop } from "../../types/heritage";
import { buildStory, cited, pair } from "../story";

interface CheckPair {
  label: Localized;
  explanation: Localized;
  // Each prompt cites a one-based paragraph. The first two choices answer
  // the respective prompts; drawAttempt shuffles choices before display.
  prompts: [[number, Localized], [number, Localized]];
  choices: [Localized, Localized, Localized, Localized];
}

interface StoryDraft {
  slug: string;
  name: Localized;
  summary: Localized;
  paragraphs: [Localized, Source, ...Source[]][];
  checks: [CheckPair, CheckPair, CheckPair];
}

type WalkDraft = StoryDraft & Pick<Stop, "coords" | "triggerRadiusM">;

/** A mapped draft shares its narration and check format with standalone stories. */
export function walk(id: string, name: Localized, drafts: WalkDraft[]): Route {
  const stories = collection(id, name, drafts);
  return {
    id, name, bundledOnly: true,
    stops: stories.stops.map((story, index) => {
      const { coords, triggerRadiusM } = drafts[index];
      return { ...story, coords, triggerRadiusM, coordsVerified: false };
    }),
  };
}

const categories = ["history", "place", "meaning"] as const;

export function collection(id: string, name: Localized, drafts: StoryDraft[]) {
  const stops = drafts.map((draft, index): GuideStory => {
    const storyId = `${id}.${draft.slug}`;
    const passages = draft.paragraphs.map(([text, ...sources]) => {
      const marks = "[]".repeat(sources.length);
      return cited(text.vi + marks, text.en + marks, ...sources);
    });
    const { story, storyCitations } = buildStory(storyId, Object.fromEntries(
      passages.map((passage, position) => [String(position), passage])
    ));
    const facts = draft.checks.map(({ label, explanation, prompts }) => ({
      label, value: explanation,
      sources: [...new Set(prompts.flatMap(([paragraph]) => {
        const [, ...sources] = draft.paragraphs[paragraph - 1];
        return sources;
      }))],
    }));
    const quiz = draft.checks.flatMap(({ prompts, choices }, group) =>
      prompts.map(([paragraph, prompt], correctIndex): QuizQuestion => {
        const { vi, en } = passages[paragraph - 1];
        const evidence = pair(vi, en);
        return {
          id: `${storyId}-${group}-${correctIndex}`, category: categories[group],
          prompt, options: choices, correctIndex, evidence, hint: evidence, why: facts[group].value,
        };
      })
    );
    return {
      id: storyId, order: index + 1, name: draft.name, summary: draft.summary,
      story, storyCitations, quiz, sources: [...new Set(storyCitations.map(c => c.source))],
      facts, suggestedQuestions: [],
    };
  });
  return { id, name, stops };
}
