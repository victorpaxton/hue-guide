# Session handoff

State of the app as of 2026-08-16, for a fresh session. `AGENTS.md` holds the
rules that stay true; this file holds where things got to and what bit us.

Read this, then `AGENTS.md`, then `PLAN.md` (the original MVP plan and its
outcome).

---

## What this is

A heritage audio guide. The visitor walks a route, arriving at a stop plays its
story, and answering a short **story check** about that story earns the stamp.
Stamps reward attention, not presence — that distinction is the product.

## Stack, and one hard constraint

```
Expo SDK 57 · React Native 0.86.3 · React 19.2 · expo-router · NativeWind 5 + Tailwind 4
Zustand + AsyncStorage · expo-audio + expo-speech · @maplibre/maplibre-react-native
```

**The SDK is back on 57, and that pin is retired.** The rollback 57 → 54 was
made because Expo Go on the App Store was 54.0.2 and nothing newer could open on
an iPhone. Expo Go now ships SDK 57 only, so 54 had become the thing breaking the
iPhone loop rather than the thing protecting it. 55 and 56 were skipped on the
way back up — both carry a Hermes V1 memory regression affecting
`react-native-worklets`, and `expo@57.0.9` is the first release clear of it.

The loop is a dev build now, not Expo Go: `npm run apk` on Android, and
`npx expo run:ios --device` from a Mac for iPhone (free Apple ID, 7-day cert).

## Current shape

```
app/index.tsx            Destinations picker — the entry screen
app/(tabs)/route.tsx     The walk: map, sofa controls, stop list
app/(tabs)/passport.tsx  Stamps, grouped by destination
app/stop|check|guide|photo|settings

data/routes/             dai-noi-hue.ts, le-loi-hue.ts, thien-mu-hue.ts,
                         lang-tu-duc.ts, lang-minh-mang.ts, index.ts
lib/content.ts           Route-aware accessors — no module-level singleton
hooks/useProximity.ts    Arrival detection, hysteresis, sofa steering
```

Five destinations, all in Huế and all researched against cited sources: Đại
Nội, Đường Lê Lợi, Chùa Thiên Mụ, Lăng Vua Tự Đức and Lăng Vua Minh Mạng. The Bách Khoa
TP.HCM GPS test route that used to sit here has been removed, so there is no
longer any unsourced scaffolding prose in the repo.

## What works

Arrive → notify → narrate → story check → stamp → photo → passport, in both
languages, on either destination, **in any order** (there is no sequence gate;
entering at stop 5 is fully supported and tested).

Narration is a recording when one exists in `constants/images.ts`, otherwise
device text-to-speech reading `stop.story`. Only `dai-noi-hue.ngo-mon` has a
recording, and it is a machine-generated placeholder.

## What is deliberately not done

- **Coordinates are unverified** (`coordsVerified: false`) everywhere. Đại
  Nội's were read off a map and are demonstrably compressed — five pairs of
  trigger circles overlap, and stops 6/7 sit 15 m apart, below GPS resolution.
  The four later destinations take their coordinates from OpenStreetMap, which
  is good enough to walk but has still not been checked on the ground.
- **Pocket mode.** Background audio and background geofencing need a dev build.
  In Expo Go the screen must stay on, which is why the route screen holds
  `expo-keep-awake` while in real-GPS mode.
- **Photos are stand-ins** from Wikimedia Commons, bundled not hotlinked. Several
  are CC BY / CC BY-SA and **require author credit if this ships** — see
  `assets/images/stops/ATTRIBUTION.md`. Đại Nội's at least depict the right
  monument, as do Lê Lợi's. **The three newest destinations are only partly
  photographed** — a stop is given a picture only where the Commons file names
  that feature in its own title, and the rest fall back to a plain indigo frame
  rather than borrow a photo of somewhere else.

---

## Traps that already cost time

**`npx expo start` may die on `TypeError: fetch failed`.** It is a network call
in dependency validation, unrelated to the project. Use `npx expo start --offline`.

**lightningcss on Windows.** `npm install` can resolve only the Linux binary and
the web bundler then fails on `Cannot find module '../lightningcss.win32-x64-msvc.node'`.
A clean install on Windows fixes it properly; `npm install lightningcss-win32-x64-msvc@1.30.1 --no-save`
patches it. Native bundles are unaffected — the iOS bundle is byte-identical.

**`metro.config.js` stubs `node:*` except `node:async_hooks`.** The exception is
load-bearing: expo-router renders routes in Node during a web export and needs a
real AsyncLocalStorage. Stubbing it fails the export.

**Verification scripts compile to a scratch dir.** They import a *compiled* copy
of `lib/content.ts`. After changing that file the build must be regenerated or
the checks silently validate code that no longer exists — this happened, and two
"all checks passed" results were meaningless. Rebuild before trusting them.

**`npm audit` shows a pile of vulnerabilities.** The root causes are build-time
tooling that never ships in the app. **Never run `npm audit fix --force`** — it
rewrites the dependency tree with no regard for what the SDK pins, and the
NativeWind 5 preview / Tailwind 4 stack is the first thing it breaks.

## Verify with

```bash
npm run typecheck && npm run lint
npm run simulate                                      # replays both routes
npx expo export --platform ios --output-dir <tmp>     # bundles, incl. native modules
```

`expo-doctor` should be 18/18.

`npm run simulate` walks every route past the real `decideArrival` and checks
each stop announces itself exactly once, in order. It compiles first, in the
same command, because the earlier version of this check imported a stale
compiled copy of the code it was validating and passed twice while meaning
nothing. Do not split the compile from the run.

Its useful output is the last column, the closest gap between two arrivals:
every story is cut off by the next arrival, so that number is how little of a
story the visitor hears in the worst case. Đại Nội's coordinates put three
stops in range at once, and that column is where the damage shows up — count
and order stay green regardless. A content-rule checker still lives only in an
old scratchpad and is worth rebuilding here too.

---

## Suggested next steps

1. **Walk any route on real GPS.** Nothing has tested a real arrival yet. Watch
   the accuracy figure shown next to the distance — trigger radii run 25–35 m,
   so a worse fix than that explains any missed arrival.
2. **Re-tag coordinates on site** and reconsider whether Đại Nội's Thế Miếu and
   Hiển Lâm Các should be one stop rather than two 15 m apart.
3. ~~Set an API key for the guide chat.~~ **Done.** The chat runs on Gemini via
   a plain `fetch` (`lib/guide.ts`, `EXPO_PUBLIC_GEMINI_API_KEY` in the
   gitignored `.env`); `@anthropic-ai/sdk` has been removed. The key still has
   to reach an EAS build separately — `eas.json` env is committed, so use
   `eas env:create` rather than putting it there.
4. An intro screen explaining *stamps reward attention, not presence*. The
   product's whole differentiator is never stated to a first-time user.

## Use the Expo plugin

`expo@claude-plugins-official` v1.10.2 is enabled in `.claude/settings.json` but
was installed mid-session, so it never loaded — none of its 23 skills or its MCP
server were available for any of the above. In a fresh session they should be.
`expo-upgrade`, `expo-router`, `expo-tailwind-setup` and `expo-dev-client` are
all directly relevant to work already done here.
