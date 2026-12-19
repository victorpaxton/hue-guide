import { writeFileSync } from "node:fs";
import { join } from "node:path";

import { routes } from "../data/routes";
import { validateBank } from "./quiz-validation";

const instructions = `Draft a bilingual listening comprehension bank for a heritage audio walk.
Use ONLY the supplied narration. Never use outside knowledge, the title alone, or things visible only on site.
Return JSON {"questions":[...]} with 15 distinct questions, five per category:
history (people, events, chronology), place (layout, architecture), meaning (function, significance).
If the narration cannot support enough distinct questions return {"questions":[]} instead of inventing facts.
Each question has id (unique string), category, prompt, options, correctIndex (0-based integer), evidence, why.
Prompt, each option, evidence and why are bilingual objects {"vi":"...","en":"..."}.
Write natural equivalent questions and four concise, distinct options in the same order in both languages.
Exactly one answer must follow directly from the story. Use plausible alternatives contradicted by the text.
Copy one or two full supporting sentences verbatim from EACH corresponding script for evidence.
Explain the answer briefly in why. Avoid trivia, tricks, opinions, negatives and repeated concepts.
Examples of question design (not additional facts; never copy example names into a different stop):
- Passage: "Above the entrance is the Moon Pavilion." Good: "What stands above the entrance?" Answer: "The Moon Pavilion". Use other named buildings as alternatives.
- Passage: "The abdication marked the end of the monarchy." Good: "What came to an end with the abdication?" Answer: "The monarchy". Bad: "At what exact minute did it happen?"
- Never ask about the gate's dimensions if the passage gives only its location.`;

async function main() {
  const flag = process.argv.indexOf("--stop");
  const stop = routes.flatMap((route) => route.stops).find((item) => flag >= 0 && item.id === process.argv[flag + 1]);
  if (!stop) throw new Error("Usage: npm run generate-quiz -- --stop dai-noi-hue.ngo-mon");
  const key = process.env.GEMINI_API_KEY || process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!key) throw new Error("Set GEMINI_API_KEY for editorial generation");
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(120000),
    body: JSON.stringify({
      model: process.env.EXPO_PUBLIC_GEMINI_MODEL || "gemini-3.5-flash-lite",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: instructions },
        { role: "user", content: JSON.stringify({ narration: stop.story }) },
      ],
    }),
  });
  if (!response.ok) throw new Error(`Gemini returned HTTP ${response.status}`);
  const body = await response.json() as { choices?: { message?: { content?: string } }[] };
  const draft = JSON.parse(body.choices?.[0]?.message?.content ?? "{}") as { questions?: unknown };
  const bank = validateBank(draft.questions, stop.story);
  for (const category of ["history", "place", "meaning"]) {
    if (bank.filter((q) => q.category === category).length !== 5) throw new Error(`Expected five ${category} questions`);
  }
  // Outside the bundled content tree. Never modify the approved bank automatically.
  const output = join(".scripts-build", `${stop.id}.${Date.now()}.draft.json`);
  writeFileSync(output, JSON.stringify(bank, null, 2), { flag: "wx" });
  console.log(`Draft only: ${output}. Review answers, distractors and both translations before publishing.`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Quiz generation failed");
  process.exitCode = 1;
});
