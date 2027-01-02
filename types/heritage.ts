export type Lang = "vi" | "en";

/** A string that exists in both app languages. */
export type Localized = Record<Lang, string>;

export interface Fact {
  sources?: Source[];
  label: Localized;
  value: Localized;
}

export interface Source {
  publisher?: string;
  title: string;
  url?: string;
}

export interface StoryCitation {
  /** Position in the plain narration, before the following space or paragraph break. */
  offset: Record<Lang, number>;
  source: Source;
}

export interface Coords {
  latitude: number;
  longitude: number;
}

/**
 * Where the answer to a question can be found.
 *
 * `"story"` — in that stop's narration. The default, and the safe one.
 * `"observation"` — on the thing itself, standing in front of it. This is the
 * one kind of question a classroom cannot ask, which is the whole point of
 * walking there. It is also the easiest kind to get wrong: an observation
 * question that has not been checked on site is a guess dressed as a fact.
 * Never author one from a photograph or a map.
 */
export type QuestionKind = "story" | "observation";

/**
 * One question in a stop's story check.
 *
 * A `"story"` answer must be findable in that stop's narration — a question
 * needing outside knowledge is a bad question, not a hard one. `hint` quotes
 * the line of the story that answers it; `why` explains the fact once it has
 * been answered, and is shown whether the visitor was right or wrong.
 */
export interface QuizQuestion {
  category?: "history" | "place" | "meaning";
  evidence?: Localized;
  id: string;
  /** Absent means `"story"`, which is the overwhelming majority. */
  kind?: QuestionKind;
  prompt: Localized;
  options: Localized[];
  correctIndex: number;
  /**
   * Shown on a wrong answer, under "where the answer was".
   *
   * There is no second attempt at the question, so this is not a nudge towards
   * a retry — it tells the visitor where to listen again before retaking the
   * whole check.
   */
  hint: Localized;
  /**
   * Shown after the question is answered correctly, and again beneath a wrong
   * answer once it is fixed. Getting it right and learning nothing about why is
   * the failure mode a recall quiz falls into by default.
   */
  why?: Localized;
}

/**
 * A question and its answer, authored to be asked *before* the story.
 *
 * **Nothing renders this today.** It backed a screen that opened on arrival,
 * which meant the story never started on its own — the visitor had to take the
 * phone out and tap through a guess, and a guide you have to look at is not the
 * guide this is. The screen is gone; the writing was kept.
 *
 * The hook itself is worth keeping, and it survives fine without a screen: the
 * narration can open with the question, leave a beat, then answer it. Guessing
 * and being corrected beats listening passively, and it costs nothing to be
 * wrong. When that lands, `prompt` and `reveal` are the raw material — fold
 * them into `story` and delete this.
 */
export interface Prediction {
  id: string;
  prompt: Localized;
  options: Localized[];
  correctIndex: number;
  reveal: Localized;
}

export interface GuideStory {
  id: string;
  /** Position in the route or collection, 1-based. */
  order: number;
  name: Localized;
  /** One line, shown in the route list. */
  summary: Localized;
  /** Narration in reading order, with blank lines between paragraphs. */
  story: Localized;
  storyCitations?: StoryCitation[];
  facts: Fact[];
  /**
   * Opening questions for a chat about this stop.
   *
   * **Nothing renders these today.** They seeded the per-stop guide chat, which
   * could only rephrase the text below and had to decline anything absent from
   * it. That chat was replaced by a single global assistant that answers
   * anything and is given none of this content, so per-stop openers no longer
   * have a screen to sit on — `constants/strings.ts` carries general ones now.
   *
   * Kept, like `prediction`, because the writing is sound and the screen may
   * come back. If a stop-aware chat ever returns, this is the raw material.
   */
  suggestedQuestions: Localized[];
  /**
   * Source material for a spoken hook, not something the app reads. See
   * `Prediction` — kept so the authored questions survive until the narration
   * can carry them.
   */
  prediction?: Prediction;
  /** Reviewed bank. Short legacy banks use all their questions. */
  quiz: QuizQuestion[];
  sources: Source[];
}

export interface Stop extends GuideStory {
  coords: Coords;
  /**
   * False until the coordinate has been captured on site with a real GPS fix.
   * Seed values are read off a map and are good enough for sofa mode only.
   */
  coordsVerified: boolean;
  triggerRadiusM: number;
}

export interface Route {
  /** Bundled stills and device speech; no remote asset pack. Web panoramas are separate. */
  bundledOnly?: boolean;
  id: string;
  name: Localized;
  stops: Stop[];
}
