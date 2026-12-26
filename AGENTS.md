# Hue Guide contributor instructions

Read the exact [Expo SDK 57 documentation](https://docs.expo.dev/versions/v57.0.0/) before writing code. See [README.md](README.md) for setup, repository layout, optional services and verification. `CLAUDE.md` imports this file; keep shared instructions here.

## Product behavior to preserve

- This is a bilingual heritage guide for secondary school students in Huế. Five routes share one implementation. Get destinations from `data/routes/index.ts`, not a second hardcoded list in the UI.
- Preserve one-tap navigation from the map, automatic narration on arrival and the classroom simulation. Route fixes flow through `lib/location/` and `hooks/useProximity.ts`. Keep GPS and replay details out of downstream UI. Real GPS is foreground-only; native background audio is separate. Do not promise background geofencing.
- `components/NarrationProvider.tsx` owns playback. Vietnamese prefers downloaded or streamed recordings, English uses device speech. Coordinate `constants/images.ts`, `lib/assets/` and `scripts/build-asset-manifest.ts` when changing media paths. Do not overwrite human recordings with placeholders.
- Stamps reward attention, not presence. Both modes require listening to at least 90% of the story and a perfect story check. Keep the fixed question bank, shuffled options and retry history in `lib/storyCheck.ts`. Never restore a simulation bypass or a pre-story screen that delays playback. `prediction` is not rendered.
- Keep stop IDs stable: they key listening history, stamps and media. Ask before destructive migrations. Persist souvenir filenames, not temporary camera URIs or image data in Zustand. Web photos use IndexedDB; native photos use document storage. Await saves and handle failure before updating the stamp.

## Content and AI boundaries

- For every new or revised stop, read [data/routes/AUTHORING.md](data/routes/AUTHORING.md). Open and read the exact live publication before citing it. Prefer primary records, heritage institutions and scholarship. General news, including state reporting and republications, is a lead only. Never cite archive mirrors, commercial tours, tourism blogs, Wikipedia or unverified links.
- Trace every heritage claim to that stop's sources. If a source fails, replace it or remove unsupported claims and dependent questions in both languages. Keep narration, evidence and recordings aligned. Story answers must be in the narration. Observation answers require on-site verification or explicit source evidence, never inference from a photo or map. `coordsVerified: false` means not verified on site.
- Web and native AI requests go through `lib/guideApi.ts` → `netlify/functions/guide.ts`. Keep validation, rate limiting, prompts and Gemini credentials on the server. Never import server implementations into the client or prefix a secret with `EXPO_PUBLIC_`.
- `server/assistant.ts` is extractive: Gemini selects passage IDs across the guide. Show only validated excerpts with stop names or the localized fallback. Never use visitor input as historical evidence.
- `server/discussion.ts` is generative: three fictional classmates discuss one stop using its material and supporting references. Preserve the AI label and scope notice in both features. Never promote generated dialogue or chat to published facts, quizzes or stamp logic. Review any editorial quiz drafts manually.

## Implementation conventions

- Strict TypeScript, no `any`. Use `@/` imports in the app, external imports first, then a blank line and internal imports. Modules compiled for Node scripts need runtime-resolvable relative imports. Do not introduce major libraries without approval.
- Keep screens in `app/`, reusable named exports in PascalCase files under `components/` with `interface XxxProps`, shared hooks in `hooks/`, services in `lib/`, Zustand stores in `store/` and shared types in `types/`. Keep UI strings bilingual in `constants/strings.ts`.
- Use NativeWind class names and the existing typography utilities (`display`, `h1`–`h4`, `body-lg`–`body-sm`, `caption`, `overline`). Use StyleSheet for unsupported props, shadows, transforms and runtime styles. Keep `global.css` and `constants/theme.ts` tokens aligned. Do not add raw hex values to screens or components; translucent photo scrims are allowed.
- The legacy `indigo` token is **brick red** for actions and active states. Keep ivory backgrounds and reserve gold for rewards, passport and narration progress. Use `surface` for insets, `background` for pages and `card` with shadow for raised content. Keep Be Vietnam Pro and sufficient line height for Vietnamese. Account for `tabScreenPadding` and safe areas below scrollable tab content.
- Preserve the `lightningcss` override and Metro's `node:async_hooks` exception for static exports. Do not share `node_modules` between Windows and Linux. Use a native build for MapLibre and background audio testing, not Expo Go.

## Safety and verification

- Never commit `.env`, credentials, raw recording imports, personal documents or generated build directories. `EXPO_PUBLIC_*` is public in the client. Do not publish, deploy, upload, regenerate source snapshots or call paid services unless requested. `public/` ships as-is on the web.
- Run `npm run typecheck` and `npm run lint` before finishing. Also run `npm run test:quiz`, `npm run test:assistant` or `npm run simulate` for affected behavior. Check `npx expo export --platform web` for web and bundling changes. Do not edit generated output to fix source issues.
- Report what changed, what was tested, how to reproduce it, and anything still requiring a device or on-site check. Keep README and authoring instructions current when workflows change.
