# Huế Guide

A heritage audio guide to five destinations in Huế: Đại Nội, đường Lê Lợi,
Chùa Thiên Mụ, Lăng Tự Đức and Lăng Minh Mạng.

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

### Optional: the guide chat

`Ask about this stop` calls the Claude API. Without a key the screen says so and
the composer stays shut — the rest of the app is unaffected.

```bash
# .env
EXPO_PUBLIC_ANTHROPIC_API_KEY=sk-ant-...
```

The guide may only rephrase the curated text in `data/route.ts`. If an answer is
not in that reference it declines, which is correct behaviour rather than a bug.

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

## Why SDK 54

Expo Go on the App Store is **54.0.2**, and Expo has not published a newer iOS
build. On SDK 55+ an iPhone rejects the project with "requires a newer version
of Expo Go", and the only ways round that are TestFlight or a paid Apple
Developer account. SDK 54 keeps the iPhone loop free and instant, and it is
still what `create-expo-app` generates. Do not upgrade the SDK.

Android is not version-locked the same way: `npx expo start` installs a matching
Expo Go APK itself.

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
