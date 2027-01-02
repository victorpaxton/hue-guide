import assert from "node:assert/strict";

import { collections, getRouteOfStop, getStop, guideGroups } from "../lib/content";
import { distanceM } from "../lib/geo";
import { routes } from "../data/routes";
import { daiNoiHue } from "../data/routes/dai-noi-hue";
import { langMinhMang } from "../data/routes/lang-minh-mang";
import { langTuDuc } from "../data/routes/lang-tu-duc";
import { leLoiHue } from "../data/routes/le-loi-hue";
import { ngoMon } from "../data/routes/ngo-mon";
import { thienMuHue } from "../data/routes/thien-mu-hue";
import { buildStory, cited, pair } from "../data/story";
import { drawAttempt } from "../lib/storyCheck";
import { validateBank } from "./quiz-validation";
import { acceptedSource } from "./source-policy";

for (const host of ["dantri.com.vn", "thanhnien.vn", "tuoitre.vn", "baogiaothong.vn",
  "baochinhphu.vn", "huengaynay.vn", "vietnam.vn", "vietnamplus.vn"]) {
  assert.equal(acceptedSource(`https://www.${host}/article`), false);
}

assert.equal(routes.length, 9);
assert.equal(getStop("duong-no.am-ba"), undefined);
assert.deepEqual(
  routes.filter(route => route.id.startsWith("lang-")).map(route => route.id),
  ["lang-gia-long", "lang-minh-mang", "lang-tu-duc", "lang-khai-dinh"],
  "Royal tombs follow the emperors' reigns",
);
for (const [id, count] of [
  ["lang-khai-dinh", 3], ["lang-gia-long", 4], ["cung-an-dinh", 2], ["duong-no", 2],
] as const) {
  const route = routes.find(item => item.id === id);
  assert.ok(route, id);
  assert.equal(route.stops.length, count, id);
  route.stops.forEach((stop, i) => {
    assert.equal(getRouteOfStop(stop.id), route);
    assert.equal(getStop(stop.id), stop);
    assert.equal(stop.order, i + 1);
    assert.equal(stop.coordsVerified, false);
    assert.ok(stop.triggerRadiusM > 0);
    for (const other of route.stops.slice(i + 1)) {
      assert.ok(distanceM(stop.coords, other.coords) > stop.triggerRadiusM + other.triggerRadiusM, stop.id);
    }
    assert.equal(stop.facts.length, 3);
    assert.equal(stop.quiz.length, 6);
    const first = drawAttempt(stop.quiz);
    const retry = drawAttempt(stop.quiz, first.history);
    assert.equal(new Set([...first.questions, ...retry.questions].map(q => q.id)).size, 6);
  });
}
assert.deepEqual(collections.map(group => group.stops.length), [3, 9, 6, 7]);
for (const id of ["food.banh-hue-ngay-tet", "food.tom-chua-hue", "arts.trong-lung-tung"]) {
  assert.equal(getStop(id)?.quiz.length, 6, id);
}
for (const group of collections) {
  for (const story of group.stops) {
    assert.equal(getRouteOfStop(story.id), undefined);
    assert.equal(getStop(story.id), story);
    assert.ok(!("coords" in story));
    assert.equal(story.quiz.length, 6);
    assert.equal(story.facts.length, 3);
    const first = drawAttempt(story.quiz);
    const retry = drawAttempt(story.quiz, first.history);
    assert.equal(new Set([...first.questions, ...retry.questions].map(q => q.id)).size, 6);
  }
}
const stops = guideGroups.flatMap((group) => group.stops);
assert.equal(new Set(stops.map((stop) => stop.id)).size, stops.length);
const reviewed = stops.filter((stop) =>
  stop.quiz.some((question) => question.category !== undefined)
);
for (const [route, count] of [
  [daiNoiHue, 8],
  [leLoiHue, 6],
  [thienMuHue, 5],
  [langTuDuc, 7],
  [langMinhMang, 6],
] as const) {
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
    assert.ok(acceptedSource(source.url), `${stop.id}: unapproved source ${source.url}`);
    const url = new URL(source.url);
    assert.equal(url.protocol, "https:");
    assert.doesNotMatch(url.hostname, /(^|\.)(archive\.org|wikipedia\.org)$/i);
    assert.notEqual(url.pathname, "/", "Link to the publication, not the homepage");
  }
  const citations = stop.storyCitations ?? [];
  assert.ok(citations.length, `${stop.id}: no inline story references`);
  for (const [index, citation] of citations.entries()) {
    assert.ok(citation.source.url && stop.sources.includes(citation.source), stop.id);
    for (const lang of ["vi", "en"] as const) {
      assert.ok(citation.offset[lang] > 0 && citation.offset[lang] <= stop.story[lang].length, stop.id);
      assert.ok(citation.offset[lang] >= (citations[index - 1]?.offset[lang] ?? 0), stop.id);
      assert.ok(!stop.story[lang].includes("[]"), stop.id);
    }
  }
  const bank = validateBank(stop.quiz, stop.story);
  const perCategory = bank.length / 3;
  assert.ok(perCategory >= 2, stop.id);
  for (const category of ["history", "place", "meaning"]) {
    assert.equal(bank.filter((q) => q.category === category).length, perCategory, stop.id);
  }
  for (const fact of stop.facts) {
    assert.ok(fact.sources?.length);
    for (const source of fact.sources) assert.ok(source.url && stop.sources.includes(source));
  }
}

const firstSource = ngoMon.sources[0];
const secondSource = ngoMon.sources[1];
const fixture = buildStory("fixture", {
  opening: pair("Mở đầu.", "Opening."),
  claim: cited("Một câu.[] Tiếp theo.[]", "A sentence.[] Then another.[]", firstSource, secondSource),
});
assert.deepEqual(fixture.story, pair("Mở đầu.\n\nMột câu. Tiếp theo.", "Opening.\n\nA sentence. Then another."));
assert.deepEqual(fixture.storyCitations, [
  { source: firstSource, offset: { vi: "Mở đầu.\n\nMột câu.".length, en: "Opening.\n\nA sentence.".length } },
  { source: secondSource, offset: { vi: fixture.story.vi.length, en: fixture.story.en.length } },
]);
const excerpt = fixture.question("history", "claim", pair("?", "?"), [pair("1", "1"), pair("2", "2"), pair("3", "3"), pair("4", "4")], pair("!", "!"));
assert.deepEqual(excerpt.evidence, pair("Một câu. Tiếp theo.", "A sentence. Then another."));
assert.throws(() => cited("Một câu.[]", "A sentence.", firstSource));

const bank = ngoMon.quiz;
for (const invalid of [
  { evidence: { vi: "Không có trong bài", en: "Not in this story" } },
  { correctIndex: -1 },
  { prompt: bank[1].prompt },
  { options: Array(4).fill(bank[0].options[0]) },
]) {
  assert.throws(() => validateBank([{ ...bank[0], ...invalid }, ...bank.slice(1)], ngoMon.story));
}

for (const stop of stops) {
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
      assert.equal(attempt.history.length, Math.min(stop.quiz.length, (i + 1) * 3));
    }
    history = attempt.history;
  }
  assert.equal(JSON.stringify(stop.quiz), original);
}
console.log("Quiz checks passed: bilingual evidence, sources, validation, retries and shuffling.");
