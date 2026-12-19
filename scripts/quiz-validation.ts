import type { Localized, QuizQuestion } from "../types/heritage";

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function localized(value: unknown): value is Localized {
  return record(value) && typeof value.vi === "string" && !!value.vi.trim() &&
    typeof value.en === "string" && !!value.en.trim();
}

/** Mechanical checks only. Editors still verify entailment, translation and distractors. */
export function validateBank(input: unknown, story: Localized): QuizQuestion[] {
  if (!Array.isArray(input) || input.length < 3) throw new Error("Need at least three questions");
  const prompts = new Set<string>();
  const ids = new Set<string>();
  return input.map((item: unknown, i) => {
    const label = `Question ${i + 1}`;
    if (!record(item)) throw new Error(label);
    const { id, prompt, category, options, correctIndex, evidence, why } = item;
    if (typeof id !== "string" || !id.trim() || ids.has(id)) throw new Error(`${label}: invalid or duplicate id`);
    ids.add(id);
    if (category !== "place" && category !== "history" && category !== "meaning") {
      throw new Error(`${label}: invalid category`);
    }
    if (!localized(prompt) || !localized(why) || !localized(evidence)) throw new Error(`${label}: missing bilingual fields`);
    if (!Array.isArray(options) || options.length !== 4 || !options.every(localized) ||
        typeof correctIndex !== "number" || !Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
      throw new Error(`${label}: invalid choices or answer index`);
    }
    for (const lang of ["vi", "en"] as const) {
      const normalize = (value: string) => value.normalize().trim().toLocaleLowerCase(lang).replace(/\s+/g, " ");
      const key = `${lang}:${normalize(prompt[lang])}`;
      if (prompts.has(key)) throw new Error(`${label}: duplicate prompt`);
      prompts.add(key);
      if (new Set(options.map((option) => normalize(option[lang]))).size !== 4) {
        throw new Error(`${label}: duplicate options in ${lang}`);
      }
      if (!story[lang].includes(evidence[lang]) || evidence[lang].trim().split(/\s+/).length < 4) {
        throw new Error(`${label}: missing exact ${lang} excerpt`);
      }
    }
    return { id, category, prompt, options, correctIndex, why, evidence, hint: evidence };
  });
}
