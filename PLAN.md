# MVP plan — Đại Nội audio guide

Written 2026-08-13, executed 2026-08-14. **Phases 0–4 are done; Phase 5 is
partly done** — see _Status_ at the bottom for what landed and what did not.

Scope: roughly five hours of implementation, aimed at one thing — a visitor can
walk the route (or sofa-walk it), hear each story, answer its story check, and
collect a photo passport.

MVP rules for this pass: no defensive validation, no auth, no tests, no
abstraction that does not already have two callers. Clean code and the existing
conventions, nothing more.

---

## Where the codebase actually is

The skeleton is further along than it looks. Present and sound:

- Route list, stop detail, story check, guide chat, passport, settings — all
  routed and rendered.
- The location seam (`lib/location/`) with a real GPS provider and a sofa
  provider that replays a synthetic walk. This is the best part of the repo.
- `data/route.ts` with eight stops, bilingual, each with facts, suggested
  questions and a 2–3 question check.
- Design tokens in `global.css` + `constants/theme.ts`, Be Vietnam Pro wired up.
- A grounded guide prompt in `lib/claude.ts` that refuses to leave the reference.

What is not true yet: **the app does not run**, and **nothing ever plays**.

### Blockers

1. `node_modules` is empty — dependencies were never installed.
2. `package.json` is missing `expo-audio`, which
   [NarrationProvider.tsx:1](components/NarrationProvider.tsx#L1) imports and
   [app.json:51](app.json#L51) configures as a plugin.
3. `package.json` is missing `@react-native-async-storage/async-storage`, which
   [appStore.ts:1](store/appStore.ts#L1) imports.
4. `package-lock.json` was deleted.

### Defects found while reading

- **The story-check gate does not gate.**
  [stop/[id].tsx:37](app/stop/[id].tsx#L37) computes
  `hasRecording = isActive ? narration.available : false`. Before you press
  play, `isActive` is false, so `hasRecording` is false, so `canCheck` is true.
  Every check is reachable without listening to anything. Stamps currently
  reward presence — the exact thing the product exists to not do.
- **Arrival has no hysteresis.** [useProximity.ts:76](hooks/useProximity.ts#L76)
  fires `onArrive` on every outside→inside transition. A GPS fix jittering
  across `triggerRadiusM` restarts the narration each time it crosses.
- **Narration has no visible control.** Arriving starts a story from the route
  list; the only pause button lives inside that stop's detail screen.
- **Wrong button copy.** [check/[id].tsx:102](app/check/[id].tsx#L102) labels
  the advance button `"Question 3"` mid-quiz and `"Earn the stamp"` at the end.
  There is no `next` / `finish` string.
- `SofaLocationProvider.reset()` is never called, and the simulation stops dead
  at the end of the track with no way to restart short of toggling the mode.
- Guide chat does not auto-scroll, does not disable send while pending, and
  shows the no-key notice twice.
- `constants/images.ts` exports an empty `images` object nobody imports.
- README is still create-expo-app boilerplate.

---

## Decisions taken

**Narration gets a voice from `expo-speech`.** Reading `stop.story` aloud with
on-device TTS gives correct content in the correct language today, with no
recording session and no licensing question. It is not a stopgap that gets
thrown away: it stays as the fallback for any stop without an MP3. Dropping a
real recording into `constants/images.ts` later takes precedence automatically.
One placeholder `.wav` gets generated locally so the `expo-audio` branch is
exercised too.

**Pocket mode is foreground + local notifications.** Background geofencing needs
a dev-client build that cannot be verified in this session, so it stays out.
It lands later behind the existing `LocationProvider` interface, unchanged.

**The photo passport is in.** `setPhoto`, the `takePhoto` strings and the camera
permission are already in place; only the capture screen is missing.

### Explicitly out of scope

Background geofencing · route map · offline tile caching · account/sync ·
automated tests · languages beyond vi/en · real audio recordings · replacing
draft heritage text with sourced text.

---

## Phase 0 — Make it boot (40 min)

- `npx expo install expo-audio expo-speech expo-notifications @react-native-async-storage/async-storage`
  so SDK 57 picks the versions.
- Regenerate `package-lock.json`.
- Register `expo-notifications` in `app.json` plugins.
- Run `npm run typecheck` and `npm run lint`; fix whatever the first real bundle
  surfaces.

**Done when:** `npx expo start` loads on the iPhone and the route list renders
with all eight stops.

---

## Phase 1 — Give narration a voice (70 min)

The one change that turns a skeleton into a product.

- `hooks/useSpeechNarration.ts` — wraps `expo-speech` behind the same shape the
  audio player already exposes (`playing`, `play`, `pause`, `stop`, `onDone`).
  A hook, not a class: `useAudioPlayer` is hook-based, so a class seam like
  `lib/location/` would not fit here.
- `components/NarrationProvider.tsx` — choose per stop: recording when
  `getStopAudio` returns an asset, speech otherwise. Context gains
  `source: "recording" | "speech"`.
  - Recording marks listened at ≥90% progress, as today.
  - Speech marks listened on `onDone`. TTS boundary events are iOS-only, so
    speech reports an indeterminate "speaking" state rather than a fake bar.
- **Fix the gate.** `canCheck` becomes `listenedStopIds.includes(stop.id)`, full
  stop. Since every stop now narrates, there is no "no recording" escape.
  Sofa mode doubles as the testing affordance: while `locationMode === "sofa"`,
  checks unlock without listening, so a full pass does not cost 20 minutes of
  TTS. No new state — sofa mode already means "I am testing".
- `components/MiniPlayer.tsx` — a bar above the tab bar showing the active stop,
  play/pause and progress, tappable through to that stop. Mounted once in
  `app/(tabs)/_layout.tsx`.
- Generate `assets/audio/ngo-mon.en.wav` via Windows SAPI and register it in
  `constants/images.ts`, so one stop proves the file path works.

**Done when:** tapping a stop speaks its story; the mini player pauses it from
any screen; the check stays locked until the story finishes.

---

## Phase 2 — Arrival that reaches a pocketed phone (60 min)

- `lib/notifications.ts` — permission request plus `notifyArrival(stop, lang)`.
  Requested once on first launch, alongside location.
- `hooks/useProximity.ts` — hysteresis: enter at `triggerRadiusM`, leave at
  `triggerRadiusM * 1.5`. One constant, kills the boundary-jitter replay.
- Arrival policy in one place: on enter, if the stop is not already listened,
  fire the notification and start narration. Already-stamped stops stay quiet.
- Sofa controls in `app/settings.tsx` — start / pause / restart the walk, and
  jump straight to a chosen stop. Wires up the dead `reset()` and makes every
  later phase testable from the desk.

**Done when:** a sofa walk auto-plays each stop in order with the screen locked,
and a notification names the stop that just started.

---

## Phase 3 — The stamp payoff (60 min)

- `app/photo/[id].tsx` — `expo-camera` capture, writes the URI through
  `setPhoto`. Offered from the check-passed screen and re-takeable from the
  passport.
- `app/(tabs)/passport.tsx` — render the photo in earned slots, show the earned
  date, and a completion state at 8/8.
- New strings: `next`, `finish`, `earnedOn`, `routeComplete`.

**Done when:** passing a check offers a photo, and the passport fills with
pictures the visitor took at each stop.

---

## Phase 4 — Fix and finish (50 min)

- Story check: correct `next` / `finish` copy, plus a question-progress row.
- Guide chat: auto-scroll to newest turn, disable send while pending, drop the
  duplicate no-key notice.
- Delete the dead `images` export.
- Rewrite `README.md`: install, run, `EXPO_PUBLIC_ANTHROPIC_API_KEY`, sofa mode,
  and what `sources` on a stop are for.
- `npm run typecheck` and `npm run lint` clean.

---

## Phase 5 — Buffer (40 min)

Whatever ran over, then content: fill `sources[]` on the stops where a citation
can be given confidently. Text gets written from the sources, not the other way
round.

---

## Status

Phases 0–4 landed. Every step was verified with `npm run typecheck`,
`npm run lint`, and a full `npx expo export --platform ios` bundle.

Four things were found during the work that the plan did not anticipate:

- **`metro.config.js` stubbed one Node module too many.** The `node:*` → empty
  rule added for the Anthropic SDK also caught `node:async_hooks`, which
  expo-router needs to render routes in Node. The repo declared
  `web.output: "static"` but could not build it — the export died on
  "AsyncLocalStorage is not a constructor". Now everything except
  `node:async_hooks` is stubbed; native is unaffected and all 11 routes export.
- **The app was gated on fonts with no failure path.** `if (!fontsLoaded)
  return null` meant a permanent blank screen if font loading ever failed.
  `useFonts` returns an error for exactly this case; the app now proceeds on the
  system face rather than showing nothing.

- **Stops sit closer together than their trigger radii.** Five pairs overlap;
  Thế Miếu and Hiển Lâm Các are ~15m apart with 40m radii each. Entering one
  meant entering its neighbour on the same GPS fix, and the arrival loop called
  `playStop` for both — so the visitor would hear whichever story won the race.
  Arrival now announces only the nearest newcomer, and leaves the losers marked
  *outside* so each still gets its turn once it is closest. Simulated over the
  whole route, all eight stops now arrive exactly once, in order. The real fix
  is smaller radii once the coordinates are captured on site.
- **A story still playing gets interrupted by the next arrival.** Kept as-is
  deliberately: for a walking guide, where you are is the truth. The
  pathological case comes entirely from the coordinate spacing above, and
  queueing machinery would be fixing the wrong layer.

  **Superseded 2026-08-16.** Still true that where you are is the truth — but
  the loop was not honouring it. One arrival fired per fix, so an overlap
  staggered the arrivals instead of resolving them: the nearest stop played,
  and on the very next fix the runner-up started and cut it off, leaving the
  *farther* story running. At Đại Nội that was 0.7 s of story in sofa mode.
  `lib/arrival.ts` now lets only the nearest in-range stop arrive, and a stop
  already playing blocks anything farther from interrupting it. Verified by
  `npm run simulate`; no queueing machinery was added.

Beyond the planned phases, the route list now shows a stop's state on its
action button — "I'm here" until the story has been heard, then "Earn the
stamp" — the stop screen shows narration progress (text-to-speech gives no
other sign that it is advancing), and **Reset progress** asks before deleting
every stamp and photo.

Not done, and why:

- **`sources` were still empty at the time of this write-up.** (Since resolved
  for Đại Nội: all eight stops were rewritten against real sources in a later
  enrichment pass, and the `contentStatus` marker was retired once that text
  was accepted as final.) Content was checked mechanically: bilingual completeness is
  100%, every quiz answer is findable in its stop's narration, and correct
  answers are spread across positions (5/5/7). The heritage claims themselves
  remain unverified.
- **Background geofencing**, by the original decision — it needs a dev-client
  build that cannot be verified from here.

## Risks

- **TTS voice quality for Vietnamese** varies by device and by which voices are
  installed. If it is unusable on the test iPhone, the recorded-audio path is
  already built and the fix is an MP3, not a code change.
- **Notification permission on iOS** is a single prompt; denying it hides the
  arrival signal. Narration still starts, so the loop degrades rather than
  breaks.
- **The eight coordinates are unverified** (`coordsVerified: false`, read off a
  map). Sofa mode is unaffected; a real walk needs a re-tagging pass on site.
