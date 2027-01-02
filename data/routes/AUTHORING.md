# Authoring a Hue Guide destination

Use [the shared types](../../types/heritage.ts) as the schema. For a working example, compare [Ngọ Môn](ngo-mon.ts), [Đại Nội Huế](dai-noi-hue.ts) and the [route registry](index.ts). Do not duplicate the TypeScript schema in documentation.

### Standalone stories

For a topic that does not require a visit, use the existing examples in `data/collections/` instead of adding a walk or inventing coordinates. Keep the collection ID and story slug stable. Put exact publications in `sources.ts` and the reviewed allowlist in `scripts/source-policy.ts`. Each paragraph pairs the two spoken languages and lists its sources. The paragraph provides the evidence excerpt. The shared explanation for each pair also supplies one cited fact. Each of three check pairs has two distinct prompts with one-based evidence paragraph numbers. The first choice answers the first prompt; the second answers the second. The other choices must be wrong for both. Check every pairing in both languages and run the same quiz and assistant tests as for walks.

The home cards and passport use symbols from `constants/storyIcons.ts` and the stories use device speech in both languages. Do not add these collections to the route media manifest. Keep editorial drafts in `docs/content/` in sync when changing narration. For the [source readings](../../docs/content/trich-doan.md), use complete Vietnamese paragraphs or document entries without rewriting them. Pair each with its English translation and exact publication, and update the index. Keep editorial commentary out of these spoken excerpts.

## 1. Prepare the content

- Pick a stable kebab-case route ID and a slug for each stop. A full stop ID is `<routeId>.<stopSlug>`. Stamps, progress and media depend on these identifiers. Do not rename them when correcting a display title.
- Arrange stops in walking order, numbered from 1. Provide Vietnamese and English names, summaries, stories, three sourced facts per stop, a reviewed question bank and links to the original publications. Write Vietnamese royal tomb titles as “Lăng Vua Tự Đức” and “Lăng Vua Minh Mạng”.
- Use `pair`, `cited` and `buildStory` in [data/story.ts](../story.ts). Keep source objects shared across the story, facts and stop. `suggestedQuestions` is a required array even when empty. It and the optional `prediction` do not open a screen on arrival.
- Keep modern article authors out of narration and questions unless attribution is needed to distinguish a contested interpretation. Retain relevant historical people, inscriptions and official works. Keep links and citations even when shortening spoken attribution.

### Write for the ear

Use `cited(vi, en, source)` from `data/story.ts` for an inline reference.
Put `[]` immediately after the claim or sentence it supports in each
language. For two citations, use two markers in the same source order.
Reuse the exact objects in the stop's `sources` list. The reader sees a
clickable publisher credit in brackets; speech, duration estimates and
quiz excerpts use the plain text without the citation.

Keep publishing institutions out of the spoken prose unless they took
part in the story. Name a relevant author or publication when it helps
distinguish an interpretation, a legend or a primary account from fact.
Read paragraphs aloud in both languages: connect related thoughts and
give a short sentence room to land instead of stacking several in a row.

### Visitor-facing sources

Apply this policy to each new or revised stop. Older entries are not precedents.

1. **Read before writing.** Open the exact public article, verify its publisher,
   and read the passages supporting the claims. A successful HTTP status, search
   snippet, homepage, or empty JavaScript shell is not proof. For dynamic sites,
   check the rendered article or its public article data and link the reader page.
2. **Prefer current institutional publications.** Start with Huế city
   (`hue.gov.vn`), the national archives (`luutru.gov.vn`), Cục Di sản Văn hóa,
   live Huế Monuments Conservation Centre articles, the Ministry of Culture,
   national museums and UNESCO. Historical records published by a live archive
   institution are welcome. Do not use Wayback Machine snapshots or mirror links.
3. **Use news only to find leads.** Do not cite general reporting (e.g. Dân trí,
   Thanh Niên, Tuổi Trẻ), state news outlets or wire services. Republication on
   Vietnam.vn or a government domain does not change the original source.
   Follow references to primary records, scholarly editions, museum catalogues,
   institutional exhibitions, conservation reports or peer-reviewed research.
   Read and cite the underlying work directly. Check the document, not just the
   domain: a decision establishes what was approved, not that work was completed.
   Do not cite Wikipedia, travel blogs or commercial tours.
4. **Check both languages.** Verify dates, numbers, spatial descriptions and
   ceremonies against the precise passages. Do not silently resolve conflicting
   accounts or turn a conjecture into a quiz answer. Omit unsupported details.
5. **Publish direct links.** Use the article title, publisher and canonical URL.
   Reuse the same source objects in each fact's `sources` and the stop list.
   Recheck links before publication. If a page fails, find a verified alternative
   or remove the dependent claims, questions, explanations and excerpts.
   `npm run test:quiz` checks structure, not availability or historical accuracy.

---

## 2. Write the story check

- Use balanced banks: equal numbers of `history`, `place` and `meaning` questions, at least two per category. Do not pad the bank with unsupported trivia. Prefer causes, consequences and meaning.
- Use unique IDs and prompts, four distinct choices in each language, a zero-based correct index, a bilingual explanation and verbatim evidence from the narration. Verify both translations and distractors. A story answer must be findable in that stop’s own story.
- Never infer an observation answer from a photograph, a map or a guess. It must be verified on site or stated explicitly by the stop’s sources. Do not bypass narration evidence checks in the current listening banks.
- The app draws three questions and shuffles answer positions. A perfect attempt after at least 90% listening earns the stamp, including in sofa mode. The assistant and discussion do not supply answers to the quiz engine.
- Optional editorial tool: `npm run generate-quiz -- --stop dai-noi-hue.ngo-mon` sends the narration to Gemini and writes a draft under `.scripts-build/`. Use a local `GEMINI_API_KEY` and review every question before incorporating it. This is not part of the visitor flow.

## 3. Verify coordinates

Capture latitude and longitude on site where the visitor will stand, with six decimal places. Leave `coordsVerified: false` for map estimates. Check the approach in both directions and keep the guide in the foreground. GPS accuracy varies.

Use 35 m as a starting trigger radius. Aim to keep each pair of stops farther apart than the sum of their radii. Where paths double back or circles overlap, inspect the arrival sequence in `npm run simulate` and test on site. A passing simulation does not certify GPS accuracy.

## 4. Register and publish

For walks with bundled photos or illustrations and device speech use `walk` in `data/collections/story.ts`. It accepts the same bilingual paragraph and check pairs as `collection`, plus the coordinates and radius of each stop. The helper marks map estimates unverified and sets `bundledOnly: true`. Register and credit the bundled previews as in step 2. No full-size media, recording, remote manifest or panorama is required in this mode. Only switch a walk to downloadable media after preparing the whole pack, including every Vietnamese recording. Check the simulated coverage expectations when adding panoramas. Do not change other walks’ availability when adding media.

1. Create the stop and route modules in `data/routes/`. Register the route in `index.ts`. Update route expectations in `scripts/test-quiz.ts` and destination counts in the README.
2. Put full photos in `assets/images/routes/<routeId>.jpg` and `assets/images/stops/<routeId>/<stopSlug>.jpg`. Place matching previews in `assets/images/preview/routes/` and `assets/images/preview/<routeId>/`. Register static imports in `routePreviews` and `stopPreviews` in `constants/images.ts`. Use the full stop ID for stop previews. Record author, origin, licence and edits in [photo credits](../../assets/images/stops/ATTRIBUTION.md).
3. Use `npm run export-stories -- vi <routeId>` to prepare recording scripts in `.audio-src/`. Provide a matching human reading at `assets/audio/<routeId>/<stopSlug>.vi.mp3`. When remote media is configured, Vietnamese playback expects the file to exist; a missing remote recording is not a reliable device-speech fallback. English uses device speech.
4. The assistant selects passages from the current guide. The separate classmate discussion can use material from `data/references/`. If updating snapshots, review permissions first: `npm run build-references` fetches sources and rewrites generated files for **all** routes. Check the diff, provenance and rights before committing. Generated text is not evidence of accuracy.
5. Run `npm run typecheck`, `npm run lint`, `npm run test:quiz`, `npm run test:assistant` and `npm run simulate`. Check both languages, links, audio, arrival, quiz retries and the passport. Follow the [media publishing steps](../../README.md#publish-media-and-web-builds) only when ready to publish.
