import assert from "node:assert/strict";

import { routes } from "../data/routes";
import { ngoMon } from "../data/routes/ngo-mon";
import { drawAttempt } from "../lib/storyCheck";
import { validateBank } from "./quiz-validation";

const bank = validateBank(ngoMon.quiz, ngoMon.story);
assert.equal(bank.length, 15);
for (const fact of ngoMon.facts) {
  assert.ok(fact.sources?.length);
  for (const source of fact.sources) assert.ok(source.url && ngoMon.sources.includes(source));
}
for (const invalid of [
  { evidence: { vi: "Không có trong bài", en: "Not in this story" } },
  { correctIndex: -1 },
  { prompt: bank[1].prompt },
  { options: Array(4).fill(bank[0].options[0]) },
]) {
  assert.throws(() => validateBank([{ ...bank[0], ...invalid }, ...bank.slice(1)], ngoMon.story));
}

for (const stop of routes.flatMap((route) => route.stops)) {
  assert.ok(stop.quiz.length > 0, stop.id);
  const original = JSON.stringify(stop.quiz);
  let history: string[] = [];
  for (let i = 0; i < 100; i++) {
    const attempt = drawAttempt(stop.quiz, history);
    const questions = attempt.questions;
    assert.equal(questions.length, Math.min(3, stop.quiz.length));
    assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
    for (const q of questions) {
      const source = stop.quiz.find((item) => item.id === q.id);
      assert.ok(source);
      assert.ok(q.options[q.correctIndex]);
      assert.equal(q.options[q.correctIndex], source.options[source.correctIndex]);
    }
    if (stop === ngoMon) {
      assert.equal(new Set(questions.map((q) => q.category)).size, 3);
      assert.ok(questions.every((q) => !history.slice(-3).includes(q.id)));
      assert.equal(attempt.history.length, Math.min(15, (i + 1) * 3));
    }
    history = attempt.history;
  }
  assert.equal(JSON.stringify(stop.quiz), original);
}
console.log("Quiz checks passed: bilingual evidence, sources, validation, retries and shuffling.");
