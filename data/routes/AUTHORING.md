# Adding a destination

What to collect, what the code needs, and the rules the compiler cannot check
for you. The authoritative types are in `types/heritage.ts` — if this file and
that file ever disagree, that file wins.

---

## 1. What you actually need to collect

Per **destination**:

| Thing | Notes |
| --- | --- |
| Slug | kebab-case, unique. `thien-mu-hue`. Becomes the route id and the prefix of every stop id. |
| Name (vi + en) | Shown on the destination picker. |
| Hero photo | One landscape image, ~1200px wide. |
| 6–10 stops | Fewer than 6 feels thin; more than 10 is a long walk. |

Per **stop** — this is the list to fill in on site:

| Thing | Notes |
| --- | --- |
| Slug | kebab-case, unique *within* the destination. `dien-thai-hoa`. |
| Order | 1-based, in walking sequence. |
| Name (vi + en) | Short. Appears on the card and the lock screen. |
| Summary (vi + en) | One line for the route list. |
| Story (vi + en) | Aim for 3–5 minutes; never pad thin evidence. |
| 2–3 facts (vi + en) | Label, value and links to the exact supporting sources. |
| 2–3 suggested questions (vi + en) | Optional. Nothing renders these since the chat became global — see `types/heritage.ts`. |
| Reviewed question bank | For revised stops, 15 bilingual questions when supported. See the rules below. |
| **Coordinates** | **Latitude/longitude, 6 decimals, captured standing there.** |
| Photo | Optional but the card looks unfinished without one. |
| Sources | Required for all heritage claims. See the policy below. |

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

## 2. Coordinates are the part that decides whether the app works

Everything else is text you can fix from a desk. A coordinate that is wrong by
100 m makes the stop unreachable and looks exactly like a broken app — this has
already cost one field trip.

- **Capture on site**, standing where the visitor will stand. A pin dropped on
  a satellite map is good enough for sofa mode and nothing else.
- Set `coordsVerified: true` **only** when it came from a real GPS fix on site.
- **Six decimal places.** Five is ~1 m, four is ~11 m and starts to matter.
- **No two stops closer than `2 × triggerRadiusM`.** At the default 35 m that
  means **70 m minimum** between any pair — not just consecutive ones. Closer
  than that and their trigger circles overlap: the visitor walks into two stops
  at once and only the nearer one narrates.
- `triggerRadiusM: 35` is the default. Raise it for a big open plaza, lower it
  for tightly packed courtyards — but keep the 2× spacing rule true.

`npm run simulate` reports the worst case for you — it cannot fail the build on
overlap, because Đại Nội legitimately has some. Read the number. Run it
before believing a route is walkable.

---

## 3. The schema

```ts
interface Route {
  id: string;              // "thien-mu-hue"
  name: Localized;
  stops: Stop[];
}

interface Stop {
  id: string;              // "thien-mu-hue.thap-phuoc-duyen"  <- MUST be prefixed
  order: number;           // 1-based, walking order
  name: Localized;
  summary: Localized;      // one line
  story: Localized;        // 300-450 words per language
  facts: Fact[];
  suggestedQuestions: Localized[];
  quiz: QuizQuestion[];
  coords: { latitude: number; longitude: number };
  coordsVerified: boolean;
  triggerRadiusM: number;
  prediction?: Prediction;   // authored only — nothing renders it, see below
  sources: Source[];
}

// Unused by the app. It backed a pre-story screen that intercepted every
// arrival, so nothing ever auto-played into a pocket; the screen went, the
// writing stayed. Intended to come back as spoken narration rather than a
// screen, so `prompt` and `reveal` should still read aloud well.
interface Prediction {
  id: string;
  prompt: Localized;
  options: Localized[];
  correctIndex: number;
  reveal: Localized;         // one line of payoff, answering the prompt
}

type Localized = { vi: string; en: string };   // BOTH always required
interface Fact   { label: Localized; value: Localized }
interface Source { title: string; url?: string }

interface QuizQuestion {
  id: string;              // "tm-thap-q1" — short, unique
  prompt: Localized;
  options: Localized[];    // 3 is the house style
  correctIndex: number;    // 0-based
  hint: Localized;         // points at the line of the story that answers it
}
```

**Stop ids are namespaced on purpose.** Stamps and listening progress persist
under the stop id, so two destinations both using `ngo-mon` — plausible, the
name recurs across Vietnamese citadels — would have one visitor's stamp
silently satisfy the other.

---

## 4. Rules TypeScript will not catch

- **Both languages, always.** A missing `vi` or `en` is a type error, but a
  Vietnamese string left in English is not. Check every field.
- **Every `"story"` quiz answer must be findable in that stop's own story.** A
  question needing outside knowledge is a bad question, not a hard one. `hint`
  exists to quote the line that answers it — if you cannot write the hint from
  the story, the question is wrong.
- **`why` is not optional in spirit.** It is shown after a *correct* answer, and
  it is the only part of the check that teaches rather than tests. A question
  someone gets right and learns nothing from has wasted their attention.
- **`kind: "observation"` answers are found on the building, not in the audio.**
  Write the `hint` to say *where to look*, not what the story said. These are
  the best questions in the app and the easiest to fabricate: **never author one
  from a photograph, a map, or a plausible guess.** Check it standing there, or
  keep it to something the stop's `sources` already state outright. A wrong
  observation question is worse than a dull recall one, because the visitor is
  looking straight at the evidence that contradicts you.
- **Story checks are retryable.** The app shuffles answer positions and selects
  up to three questions per attempt. A perfect attempt earns the stamp.
  For revised banks aim for five questions each on history, place and meaning.
  Keep categories balanced with at least two each for varied retries. Use
  four distinct choices, one unambiguous answer and a verbatim bilingual
  excerpt. Use `buildStory` in `data/story.ts` to share evidence with narration.
- **Prefer understanding to trivia.** Ask about events, causes and consequences
  rather than making visitors memorize isolated dates or measurements.
- **Every heritage claim goes in `sources`.** Write the text from the sources,
  not the sources from the text. Inventing a plausible citation to make a
  paragraph look researched is worse than shipping it uncited.
- **The assistant chat no longer reads your text at all.** It used to be
  per-stop and could only rephrase the curated content; it is now one global
  ungrounded chatbot that is given none of it. So nothing you write here
  reaches it, and nothing it says reaches a stop screen. What you author is
  still the only thing the app itself claims — write it as though the chat did
  not exist, because for your purposes it does not.
- **Lora is never used below 20px** and neither font is Poppins — irrelevant to
  content, but it is why long Vietnamese names still render cleanly.

---

## 5. Wiring a new destination in

1. Create `data/routes/<slug>.ts` exporting a `Route` (template below).
2. Register it in `data/routes/index.ts` — add to the `routes` array.
3. Drop the hero photo at `assets/images/stops/<slug>.jpg` and register it in
   `constants/images.ts` under `routePhotos`.
4. Drop stop photos in the same folder and register them under `stopPhotos`,
   keyed by the **full namespaced stop id**. A bare id silently matches nothing.
5. If the photos are not yours, record author and licence in
   `assets/images/stops/ATTRIBUTION.md`.
6. Recorded narration is optional — register it under `stopAudio` if you have
   it. Stops without a recording are read aloud by text-to-speech, which is a
   supported path, not a fallback hack.

---

## 6. Template

```ts
import type { Route } from "@/types/heritage";

export const thienMuHue: Route = {
  id: "thien-mu-hue",
  name: { vi: "Chùa Thiên Mụ", en: "Thien Mu Pagoda" },
  stops: [
    {
      id: "thien-mu-hue.thap-phuoc-duyen",
      order: 1,
      name: { vi: "", en: "" },
      summary: { vi: "", en: "" },
      story: { vi: "", en: "" },
      facts: [{ label: { vi: "", en: "" }, value: { vi: "", en: "" } }],
      suggestedQuestions: [{ vi: "", en: "" }],
      quiz: [
        {
          id: "tm-thap-q1",
          prompt: { vi: "", en: "" },
          options: [
            { vi: "", en: "" },
            { vi: "", en: "" },
            { vi: "", en: "" },
          ],
          correctIndex: 0,
          hint: { vi: "", en: "" },
        },
      ],
      coords: { latitude: 0, longitude: 0 },
      coordsVerified: false,
      triggerRadiusM: 35,
      sources: [],
    },
  ],
};
```

---

## 7. Before calling it done

```bash
npm run typecheck     # both languages present, shapes correct
npm run lint
npm run simulate      # every stop arrives once; checks trigger-circle spacing
```

`npm run simulate` picks up new routes automatically — it walks whatever is in
`data/routes/index.ts`. Watch two columns: `max N in range` must be 1, and the
arrival count must equal the stop count.
