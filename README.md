# Hue Guide

A heritage audio guide to five destinations in Huế: Đại Nội, đường Lê Lợi,
Chùa Thiên Mụ, Lăng Vua Tự Đức and Lăng Vua Minh Mạng.

The visitor walks the route with the phone in a pocket. Arriving at a stop plays
its story; answering a short **story check** about that story earns the stamp.
Stamps reward attention, not presence — that distinction is the product.

## Running it

```bash
npm install
npx expo start
```

Then open the project in Expo Go on a phone. Everything except background
behaviour works there; see **Two devices, two jobs** below.

### Optional: the assistant

The floating robot button calls the Gemini API, over a plain `fetch` to its
OpenAI-compatible endpoint — there is no vendor SDK. Without a key the screen
says so and the composer stays shut; the rest of the app is unaffected.

```bash
# .env — a free AI Studio key, no credit card
EXPO_PUBLIC_GEMINI_API_KEY=...
EXPO_PUBLIC_GEMINI_MODEL=gemini-3.5-flash-lite   # optional, this is the default
```

Flash-lite is the default on purpose. On a free key the newest flash model
returns 503 under load and the mid-tier one takes six to twelve seconds, which
is a long time to stand in the sun holding a phone; flash-lite answers in about
a second, and these are short practical answers rather than reasoning.
Model ids do get retired, so `EXPO_PUBLIC_GEMINI_MODEL` exists to switch
without a code change.

The assistant searches all stops in one conversation. Each request sends
the guide's summaries, narration and facts in the selected language, the
current stop ID when available, and up to seven recent turns to Gemini.
Only valid passage IDs are accepted. The app displays the original excerpts
with stop names, not model-written prose. Unsupported questions receive a
polite suggestion to consult an official source or an on-site guide.

**The key ships inside the JS bundle.** Anything prefixed `EXPO_PUBLIC_` is
compiled in and can be read out of the APK, so a free-tier key is the only kind
that belongs there. A public release needs this call moved behind a proxy.

## Sofa mode

Sofa mode replays a synthetic walk along the route so the whole arrival flow can
be exercised from a desk, without a trip to Huế. It is the default.

On the route screen the sofa controls let you run, pause, restart, or jump
straight to any stop — jumping drops you a leg back so the approach, and the
arrival it triggers, happen for real.

Sofa mode also unlocks the story checks. Otherwise a single test pass costs
about twenty minutes of narration across eight stops.

Switch to **Real GPS** in Settings for an actual walk.

## Narration

Each stop is narrated from one of two sources, picked per stop and per language:

- A **recording**, when `constants/images.ts` has one for that stop.
- **Text-to-speech** reading `stop.story`, for everything else.

Only `ngo-mon` has a recording today, and it is a machine-generated placeholder
from `scripts/make-placeholder-audio.ps1` whose only job is to keep the recorded
path exercised. Replace it with a real reading and drop further recordings into
`stopAudio`; they take precedence automatically, with no code change.

## Content is the boundary

`data/route.ts` is the single source of truth for heritage content, and the
limit of what the app may claim.

Every stop is written against the sources listed in its own `sources`, and Đại
Nội's eight are treated as final. There is no scaffolding route any more: the
unsourced Bách Khoa test destination has been removed.

Coordinates carry `coordsVerified`, which is still `false` on Đại Nội — those
came from Google Places listings rather than an on-site GPS fix. Re-tag them
standing there before trusting a real walk.

Quiz answers must be findable in that stop's narration. A question needing
outside knowledge is a bad question, not a hard one.

## Why SDK 57

The project sat on SDK 54 for as long as Expo Go on the App Store did — that
client was the whole iPhone loop, and anything newer would have needed TestFlight
or a paid Apple Developer account to run on a phone.

Expo Go has since moved to SDK 57 only, which turned the pin from a protection
into a liability, so the project went 54 → 57 in one step. 55 and 56 were skipped
deliberately: both carry a Hermes V1 memory regression that bites anything using
`react-native-worklets`, and `expo@57.0.9` is the first release clear of it.

The loop is now a dev build rather than Expo Go — see below.

## Two devices, two jobs

- **iPhone + Expo Go** — the day-to-day loop. Every screen, foreground
  GPS, sofa mode, in-app audio, camera, and the chat.
- **Android + EAS dev-client APK** — the only place background behaviour can be
  verified at all.

Both halves of "phone in pocket" are dev-build-only, for different reasons.
Background location needs a dev build because TaskManager has no background
execution in Expo Go. Background audio needs one because `enableBackgroundPlayback`
is a config plugin requiring a native rebuild. Never diagnose pocket mode in
Expo Go — the feature is absent there, not broken.

## Before committing

```bash
npm run typecheck
npm run lint
```

Run from a native Windows path, not `\\wsl$\...` — Metro's file watcher is
unreliable across that bridge, and `node_modules` is not portable between WSL
and Windows because `lightningcss` ships platform-specific binaries.
