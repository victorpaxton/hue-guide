# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

**The project was pinned to SDK 54, and is not any more.** That pin existed
for one reason: Expo Go on the App Store was 54.0.2, so anything newer could not
be opened on an iPhone without TestFlight or a paid Apple Developer account.
Expo Go has since moved to SDK 57 only, which inverted the argument — staying on
54 was what cost the iPhone loop. Upgraded 54 → 57 directly, skipping 55 and 56,
which carry a Hermes V1 memory regression with `react-native-worklets`.

**Expo Go is no longer the device loop.** It is a dev build on both platforms
now: `npm run apk` for Android, `npx expo run:ios --device` from a Mac for
iPhone (free Apple ID, 7-day certificate). That is a real cost — renewals, and
a Mac in the loop — but it is also what makes the MapLibre map and background
audio testable at all, neither of which Expo Go could ever run.

---

## Project

A heritage audio guide for Đại Nội, Huế. The visitor walks the route with the
phone in a pocket; arriving at a stop auto-plays its story; answering a short
**story check** about that story earns the stamp. Stamps reward attention, not
presence — that distinction is the product.

Full product plan: `~/.claude/plans/n-n-m-2025-hu-transient-nova.md`

## Tech Stack

- Expo SDK 57 · React Native 0.86 · React 19.2 · TypeScript · Expo Router
- NativeWind 5 (preview) / Tailwind CSS 4
- Zustand + AsyncStorage persistence
- expo-location, expo-audio, expo-camera
- Gemini over plain `fetch` for the assistant chat — no SDK, see `lib/assistant.ts`

Do not introduce new major libraries without asking first.

## Conventions

Structure follows the reference repo `adrianhajdin/react-native-lingua`:

```txt
app/          routes and screens only
components/   reusable UI — PascalCase files, named exports
constants/    theme.ts, strings.ts, images.ts
data/         hardcoded typed content (route.ts)
hooks/        shared hooks
lib/          helpers and external services
store/        Zustand stores
types/        shared types + ambient declarations
```

- Path alias is `@/*` → repo root. Import order: external, blank line, internal.
- Components take an `interface XxxProps` and use named exports.
- TypeScript strict. No `any`.

## Styling

Use NativeWind classNames. Reach for `StyleSheet` only where className is not
supported: `SafeAreaView`, `KeyboardAvoidingView`, `Modal`, `TextInput`,
`ScrollView` content containers, `Pressable`/`TouchableOpacity` style props,
shadows, transforms, and runtime-computed styles.

Design tokens live in `global.css` (`@theme`) with matching constants in
`constants/theme.ts` for the StyleSheet cases. Typography uses the BEM
utilities `display`, `h1`–`h4`, `body-lg`, `body-md`, `body-sm`, `caption`,
`overline`. Add a new `@utility` when a pattern repeats rather than copying
classNames. **No raw hex in a screen or component** — every colour is a token,
including the tinted surfaces (`indigoWash`, `goldWash`, `successWash`,
`errorWash`) that exist so no screen has to invent a one-off pastel. The only
sanctioned exceptions are `rgba()` scrims laid over a photograph, which have to
be translucent and therefore cannot be a flat token.

**Indigo is the only loud colour, and gold means one thing.** Indigo (chàm)
carries every action and active state. Gold is reserved for stamps, the
passport, and narration progress — spend it on ordinary furniture and it stops
reading as a reward, which is the one thing this app's colour has to do.

Surfaces come in three depths and mixing them up is the usual styling bug:
`surface` is inset (pills, panels, wells), `background` is the page, and `card`
is raised. **Cards lift with `shadow`, not a border** — see the `shadow.card` /
`raised` / `floating` scale in `constants/theme.ts`. A hairline outline on every
surface is what made the previous design read as a form with pictures in it.

**One face: Be Vietnam Pro.** There is no serif, and therefore no size floor to
police. Headlines carry negative tracking (`letterSpacing` in `theme.ts`) —
without it a large sans is just big body text.

**The font is not Poppins.** Poppins ships no Vietnamese subset, so tone-marked
characters (ế ộ ữ) fall back to a system face mid-sentence. Any replacement must
list `vietnamese` in its Google Fonts subsets. Body line heights sit near 1.7
because Vietnamese stacks diacritics above and below the x-height; headlines run
tighter because they seldom wrap far.

**The tab bar floats.** It is inset from the screen edges and detached from the
bottom, with the mini player parked above it. Content therefore does not stop
where the bar starts: every screen inside `(tabs)` must pad its scroll view with
`tabScreenPadding` or its last row hides underneath.

## Content rules

`data/routes/` is the single source of truth for heritage content. For every
new or rewritten stop, follow the **Visitor-facing sources** policy in
`data/routes/AUTHORING.md`. Open and read the exact live publication before
citing it. Use primary records, heritage institutions and scholarly research for
history. General news (including state media and republications) is a lead,
not a citation. Do not publish archive mirrors, tourism blogs, commercial
tours, Wikipedia or unverified links.
If a source fails, replace it or remove the unsupported claim and dependent
questions in both languages; never invent a citation.

- Every heritage claim must be traceable to that stop's `sources`. Every
  destination is now cited heritage content — the unsourced Bách Khoa test
  route has been removed, so there is no longer a place in this repo where
  scaffolding prose is acceptable.
- **The assistant chat is outside this boundary, deliberately.** It is a
  general chatbot: one global thread, ungrounded, given none of the curated
  content, free to answer anything. It replaced a per-stop chat that could only
  rephrase a stop's text and had to decline the rest.

  That was a product decision, and it moves a burden onto the interface. The
  rule above still governs everything *the app* says — stop screens, stories,
  facts, quizzes. The assistant is the model talking, and it says so: every
  reply carries the `assistantLabel` tag and the thread opens with
  `assistantIntro`, "nội dung do AI tạo ra". **Do not quietly blur those two.**
  If a future change lets assistant output feed a stop screen, a stamp, or a
  quiz, the citation rule is broken and the label no longer saves it.
- A `"story"` quiz answer must be findable in that stop's narration. A question
  needing outside knowledge is a bad question, not a hard one.
- An `"observation"` answer is found on the thing itself, standing in front of
  it. This is the one kind of question a classroom cannot ask, and the easiest
  to get wrong: **never author one from a photograph or a map.** Either check it
  on site, or restrict it to something the stop's `sources` already state.
- `prediction` is authored but **nothing renders it.** The screen it fed opened
  on arrival, which meant the story never auto-played — the point of the app is
  that it starts while the phone is in a pocket. The writing is kept for a
  spoken version of the hook: narration opens with the question, leaves a beat,
  then answers it. Until then, do not wire it back into a screen.
- `coordsVerified: false` means the coordinate was read off a map. Re-tag on
  site before trusting a real walk.

## Development environment

Runs from a native Windows path (currently `C:\work\14\cultural`), not
`\\wsl$\...` — Metro's file watcher is unreliable across that bridge. Two
devices, two jobs:

- **iPhone + Expo Go** — the day-to-day loop. Covers every screen, foreground
  GPS, sofa mode, in-app audio, camera, and the chat.
- **Android + EAS dev-client APK** — the only place background behaviour can be
  verified at all.

`node_modules` is not portable between WSL and Windows: `lightningcss` ships
platform-specific binaries. Reinstall rather than copy.

## Location

Everything downstream depends only on "which stop am I near?" via
`hooks/useProximity`. Nothing outside `lib/location/` knows whether a fix came
from GPS or a replayed track — that seam is what makes **sofa mode** possible
and keeps the eventual background-geofencing upgrade contained.

**Both halves of "phone in pocket" are dev-build-only, for different reasons.**
Background location needs a dev build because TaskManager has no background
execution in Expo Go. Background audio needs one because `enableBackgroundPlayback`
is a config plugin requiring a native rebuild. Never diagnose pocket mode in
Expo Go — the feature is absent there, not broken.

## Build gotchas already solved

- `lightningcss` is pinned to `1.30.1` in `overrides`. Without it the Tailwind 4
  pipeline fails with `failed to deserialize; expected an object-like struct`.
- `metro.config.js` resolves `node:*` imports to empty, except `node:async_hooks`
  — expo-router renders routes in Node during a web export and needs a real
  AsyncLocalStorage. The rule was added for the Anthropic SDK's credential
  chain (`node:fs`); that SDK is gone, but the rule stays as a guard so a
  dependency reaching for a Node module degrades rather than fails the bundle.
- `types/css.d.ts` declares `*.css` — NativeWind 5 ships className types but no
  stylesheet module declaration.

## Before finishing

```bash
npm run typecheck
npm run lint
```

Fix errors. Explain what changed and how to test it.
