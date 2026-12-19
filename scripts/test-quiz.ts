import assert from "node:assert/strict";

import { routes } from "../data/routes";
import { daiNoiHue } from "../data/routes/dai-noi-hue";
import { leLoiHue } from "../data/routes/le-loi-hue";
import { ngoMon } from "../data/routes/ngo-mon";
import { thienMuHue } from "../data/routes/thien-mu-hue";
import { drawAttempt } from "../lib/storyCheck";
import { validateBank } from "./quiz-validation";

const reviewed = routes.flatMap((route) => route.stops).filter((stop) =>
  stop.quiz.some((question) => question.category !== undefined)
);
for (const [route, count] of [[daiNoiHue, 8], [leLoiHue, 6], [thienMuHue, 5]] as const) {
  assert.equal(route.stops.length, count, route.id);
  assert.equal(new Set(route.stops.map((stop) => stop.id)).size, count, route.id);
  route.stops.forEach((stop, index) => {
    assert.equal(stop.order, index + 1, stop.id);
    assert.ok(reviewed.includes(stop), stop.id);
    assert.equal(stop.facts.length, 3, stop.id);
  });
}
for (const stop of reviewed) {
  assert.ok(stop.sources.length, stop.id);
  for (const source of stop.sources) {
    assert.ok(source.publisher?.trim() && source.title.trim() && source.url, stop.id);
    const url = new URL(source.url);
    assert.equal(url.protocol, "https:");
    assert.doesNotMatch(url.hostname, /(^|\.)(archive\.org|wikipedia\.org)$/i);
    assert.notEqual(url.pathname, "/", "Link to the publication, not the homepage");
  }
  const bank = validateBank(stop.quiz, stop.story);
  assert.equal(bank.length, 15);
  for (const category of ["history", "place", "meaning"]) {
    assert.equal(bank.filter((q) => q.category === category).length, 5);
  }
  for (const fact of stop.facts) {
    assert.ok(fact.sources?.length);
    for (const source of fact.sources) assert.ok(source.url && stop.sources.includes(source));
  }
}

const bank = ngoMon.quiz;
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
    if (reviewed.includes(stop)) {
      assert.equal(new Set(questions.map((q) => q.category)).size, 3);
      assert.ok(questions.every((q) => !history.slice(-3).includes(q.id)));
      assert.equal(attempt.history.length, Math.min(15, (i + 1) * 3));
    }
    history = attempt.history;
  }
  assert.equal(JSON.stringify(stop.quiz), original);
}
console.log("Quiz checks passed: bilingual evidence, sources, validation, retries and shuffling.");
