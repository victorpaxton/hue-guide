# Four Huế walks and three standalone stories — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the verified Huế scripts to history, cuisine and culture without competing arrivals or invented material.

**Architecture:** Reuse `GuideStory`, `Stop`, `Route`, the existing route registry and collection authoring helper. One listening unit has one stable ID, one narration and one stamp regardless of chapter count.

**Tech Stack:** Expo SDK 57, strict TypeScript, Expo Router, Zustand and the existing Node checks.

**Spec:** [Design](../specs/2027-01-01-hue-four-walks-design.md) · [Bilingual script and sources](../../content/hue-bon-hanh-trinh.md)

## Global Constraints

Preserve all existing IDs and recordings. No `any`. No unverified site claims. Require 90% listening and three correct answers in both modes. Use six manually checked bilingual questions per new unit. No paid services, deployment, uploads or source snapshot regeneration. Only field GPS fixes can be marked verified.

## Review Focus

- A legend or news summary must not become a factual quiz answer (task 1).
- A second attempt must draw unused evidence-backed questions (task 1).
- Nearby features in one building must not compete for arrival (task 2).
- A configured remote host must not silently prevent playback when new recordings are absent (task 3).
- Missing panoramas must not be presented as verified viewpoints (task 3).

---

### Task 1: Three collection stories

**Files:** `data/collections/{food,arts,sources}.ts`, `scripts/{source-policy,test-quiz}.ts`, `constants/storyPhotos.ts`, `assets/images/preview/topics/ATTRIBUTION.md`, `docs/content/{am-thuc-hue,van-hoa-va-nghe-thuat}.md`.

**Interfaces:** Append drafts to `collection(id, name, drafts)` for `food.banh-hue-ngay-tet`, `food.tom-chua-hue`, `arts.trong-lung-tung`. No coordinates.

- [ ] Assert `assert.deepEqual(collections.map(group => group.stops.length), [3,9,6,7])` and `assert.equal(getStop(id)?.quiz.length,6)` for each new ID. Run `npm run test:quiz`; expect missing bank failures.
- [ ] Reopen B and S in the rendered city portal. For H, verify direct testimony and secure further primary evidence before adding questions about construction. Reject prompts about a royal origin, present seller location or age of the craft. Block any item that lacks six distinct answerable questions.
- [ ] Add the source URLs to the exact allowlist and use localized paragraph pairs with three two-question groups. Read every prompt against its cited paragraph in both languages. Add credited matching thumbnails or original clearly illustrative art. Keep these stories out of the walk asset manifest.
- [ ] Run `npm run test:quiz` and `npm run test:assistant`; expect six distinct questions across two attempts for each and no uncited retrieval.

### Task 2: Historical routes

**Files:** Create `data/routes/{lang-khai-dinh,lang-gia-long,cung-an-dinh,duong-no}.ts` and `data/four-walk-sources.ts`. Modify `data/routes/index.ts`, `scripts/{source-policy,test-quiz,simulate-walk}.ts`.

**Interfaces:** Export `langKhaiDinh`, `langGiaLong`, `cungAnDinh`, `duongNo` as `Route`. Each `Stop` extends `GuideStory` with `coords`, `coordsVerified`, `triggerRadiusM`. Use the grouped chapters in the design as the initial map survey list.

- [ ] Verify public visitor locations, order and spacing against maps. Merge overlapping locations before finalizing identifiers; no invented offsets. Do not enable unmapped arrivals. Check the two proposed routes inside compact sites particularly carefully.
- [ ] Add `assert.equal(routes.length,9)` and explicit new `[route,count]` pairs in `scripts/test-quiz.ts` (candidate counts `3,5,2,3` only if confirmed). Include `assert.equal(stop.coordsVerified,false)` for new map estimates. Run `npm run test:quiz` before registration; expect the old count of five.
- [ ] Construct the stops with `pair`, `cited` and `buildStory` or their existing `collection` wrapper, shared source references, three facts, three balanced check pairs and `suggestedQuestions: []`. Preserve the distinction between earlier and current exhibits and do not quiz on disputed dates for the An Định statue. Append the four routes once in `data/routes/index.ts`.
- [ ] Run `npm run test:quiz` and `npm run test:assistant`. Check all 54 prior IDs still resolve, all story IDs are unique and new evidence matches spoken text. Verify the route orders in simulation after task 3.

### Task 3: Media and validation

**Files:** `constants/images.ts`, `lib/assets/{audioPath,paths}.ts`, `scripts/{build-asset-manifest,simulate-walk}.ts`, `lib/panorama.ts`, `components/JourneyPostcard.tsx`, `assets/images/stops/ATTRIBUTION.md`, `README.md`, `data/routes/AUTHORING.md`.

**Interfaces:** `getStopAudio(stopId,lang)` returns `undefined` for speech-only material. `panoramaUrl(stopId)` returns `undefined` until a genuine viewpoint is available. Preserve the five existing panorama-positive routes.

- [ ] With remote media configured, check that a new story issues no request for an absent MP3 and starts speech; an existing recorded walk must still use its MP3. Confirm the existing blanket `assert.ok(urls.length > 0, route.id)` fails for new walks without viewpoints.
- [ ] Register licensed or original illustrations at the route and stop preview paths specified in AUTHORING. Add full-size versions only where cleared. Coordinate media availability between the client and manifest. Keep the established `NarrationProvider` in charge. Require real panorama links on the original five routes; for each new photo-only walk assert zero links and check the photo fallback without a 360° claim.
- [ ] Run `npm run typecheck`, `npm run lint`, `npm run test:quiz`, `npm run test:assistant`, `npm run simulate`, `npx expo export --platform web`. Expect all routes to pass both replay speeds and web export to resolve every image.
- [ ] Check the passport and bilingual playback on a phone-sized browser. Document actual counts, unrecorded audio and unverified positions. Walk each approach in both directions on site before certifying GPS. No release as part of this plan.
