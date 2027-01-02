<img src="public/icon-192.png" alt="Hue Guide logo" width="88" height="88">

# Hue Guide

**A bilingual audio walk through Huế, Vietnam, designed for secondary school students.** Listen to a story where it happened, answer three questions, and collect a stamp in a digital heritage passport. A simulated walk brings the same experience into the classroom.

[Open the guide](https://hue-guide.netlify.app/) · [Project overview](https://hue-guide.netlify.app/landing) · [Content guidelines](data/routes/AUTHORING.md) · [Photo credits](assets/images/stops/ATTRIBUTION.md)

## Student accounts (web)

Returning users see their [cached passport and private photos](docs/community.md#returning-visits-and-local-data) after session verification while progress refreshes in the background. Sign out on shared devices.

Browse the five heritage topics without signing in. Tap the account icon to sign in or register. Once signed in, tap your avatar to edit your nickname, choose or remove a private profile photo, view your passport or sign out. The sixth web category, **Hoạt động / Activities**, is a signed-in board where only teachers can publish articles with up to ten photos. Teachers can edit and delete their own articles. Apply [002](db/002-activities.sql), [003](db/003-activity-articles.sql), [004](db/004-activity-authors.sql) and [005](db/005-avatar.sql) in order after the base account schema. Guests can open walks, tours, narration and practice checks. Only the current session remembers which stories reached 90%; no guest results are imported. Sign in before listening to earn stamps. The passport, photos, community, Activities, AI tools and profile require a verified account. [Set up Neon, Google login and postcard moderation](docs/community.md) before running or deploying the app.

## Choose a topic

Tap a photograph in the opening fan or swipe up to explore. The fan folds into five shortcuts as you scroll. History & Heritage opens by default. Nine walks have maps and arrival playback; the original five offer media downloads. The other four topics open **25 standalone stories**: Nature & Geography (3), Huế Cuisine (9), Culture & Arts (6) and Traditional Crafts (7). Tap a story to start device speech in the selected language without starting a walk. Voices depend on the device. Select the stamp counter to open the shared passport.

Select a landscape, dish, gallery portrait or workshop print to open a standalone story. Its [bundled image and licence](assets/images/preview/topics/ATTRIBUTION.md) are separate from the five downloadable walks. Context captions distinguish illustrative subjects from the places described. Maintain the matching credit in `constants/storyPhotos.ts` when changing an image.

The [36 readings without student recordings](docs/content/trich-doan.md) use Vietnamese source excerpts with English translations. Review reuse and translation rights before publication. The five recorded walks retain their original scripts.

Both formats use the listening and quiz rules below. The standalone stories have 150 fixed questions. The 68 stories share one passport, guide assistant and discussion service; only physical stops participate in GPS and simulation. The app reads standalone content from [data/collections](data/collections/), not the [editorial drafts](docs/content/).

## Try a walk

1. Choose a destination. **Sofa mode** is the default: play the simulated walk or jump to a stop. For an in-person visit, switch to real GPS on the route as a guest or in Settings when signed in and allow location access.
2. Approach a stop to start its story, or open it from the map and press play. Read along in Vietnamese or English and follow the source links.
3. To earn stamps, sign in first. Listen to at least **90%** of the story and answer **3 out of 3** questions correctly to earn a stamp. Each retry favors unseen questions from that stop’s bank and shuffles the answers. The same rules apply in the classroom.
4. Keep the guide photo, take a souvenir, or choose a JPG, PNG or WebP (up to 12 MB) from your device on web. Gallery selection does not require camera permission. Both count as one stamp. Choose **Save and share now** to publish immediately to signed-in members, or **Save privately to passport**. Tap a saved photo in Memories to share it later or withdraw it.

**Huế qua mắt chúng mình:** Open the community card on a story or the photo icon in a tour to see the number of students who earned the stamp. Swipe the full-page postcard stack or use the arrows to browse shared photos. Counts include virtual learning, not just on-site visits. No rankings or public student profiles.

| Destination | Stops |
| --- | ---: |
| Đại Nội Huế | 8 |
| Đường Lê Lợi | 6 |
| Chùa Thiên Mụ | 5 |
| Lăng Vua Gia Long | 4 |
| Lăng Vua Minh Mạng | 6 |
| Lăng Vua Tự Đức | 7 |
| Lăng Vua Khải Định | 3 |
| Cung An Định | 2 |
| Làng Dương Nỗ | 2 |

The [four added walks](docs/content/hue-bon-hanh-trinh.md) combine 17 chapters into 11 listening stops. At Gia Long the pillars are introduced at the court. Dương Nỗ runs from the communal house to the classroom. These are map estimates, not verified visitor paths. Check the small arrival circles (especially the 10 m radii at An Định), admission and accessible approaches on site before relying on GPS.

**Passport:** Select a topic to see stamp progress. Swipe between historical destinations or use the arrows. Tap an unearned seal to open its story, or an earned seal to add a souvenir. Saved photos appear in Memories. The newest award selects its page when opening the passport.

**Homepage:** Tap a journey photograph or its folded-map icon for the map. Swipe the strip of postage stamps and tap one to start the tour there, or tap the panorama icon to start at the first stop. Stamps without a local photo show the stop number. Gold checkmarks show earned stamps. The booklet icon opens the passport, which shares the homepage’s five topic icons. The download icon reveals offline controls; the assistant is beside the language switch.

**Full-screen tour on web:** Choose **360°** on any walk. Coverage: Đại Nội 8/8, Lê Lợi 6/6, Thiên Mụ 4/5, Tự Đức 6/7, Minh Mạng 6/6, Khải Định 3/3, Gia Long 3/4, An Định 2/2 and Dương Nỗ 2/2. Bửu Thành at Gia Long uses a photograph. Khải Định and An Định open with aerial views. Select **Map → Open in Google Earth** to explore the current stop’s estimated coordinates in Earth. The car of Thích Quảng Đức and Chí Khiêm Đường use photos until suitable panoramas are verified. Some views are from nearby paths or courtyards, not the exact arrival coordinates. The player steps backward or forward; tap its title for the story and quiz, or the top counter to jump to a stop. The header quiz button unlocks at 90% listening and stays available on revisits. A gold checkmark marks an earned stamp. Opening the quiz pauses playback. When narration ends, the view stays in place. Take the quiz or choose the next stop. The last stop offers only the quiz. Pausing preserves the viewing angle. A transcript and map are available in the header. This virtual tour holds the separate simulated walk while open. Opening a panorama contacts Google using a fixed viewpoint, not the visitor’s GPS. No API key is needed. To add coverage, verify the scene and initial direction from Google Maps → Share → Embed a map and add the iframe URL by stable stop ID in `lib/panorama.ts`. Native builds retain the map and photos.

**Optional Google Earth files:** `npm run export-earth` creates per-route `docs/earth/*.kml` files. The lines show stop order, not walking directions.

**3D tour:** Tap **3D** on a walk’s map, then **Run** in Sofa mode. The camera follows the walker and settles on the narrated stop. Drag to explore (two fingers on mobile web), tap the location icon to follow again, or tap **2D** for the full route. These controls change the view, not playback or walking progress. Raised buildings use available OpenFreeMap heights, not verified reconstructions. Coverage varies. On Android and iOS, use a native build with MapLibre.

The nine routes contain **43 stops and 297 prewritten questions**. The map uses MapLibre with OpenFreeMap tiles and OpenStreetMap data. **Keep the guide in the foreground for GPS arrivals.** The current location provider does not implement background geofencing. Coordinates marked `coordsVerified: false` still need on-site checks.

## Run locally

Use Node.js 24 LTS and npm. Complete the [account setup](docs/community.md) first. Expo alone can preview the homepage but cannot serve the authenticated features.

```sh
npm ci
npx expo export --platform web
netlify dev
```

Native account support is deferred. For native platform development, install the [Expo SDK 57](https://docs.expo.dev/versions/v57.0.0/) platform prerequisites. Run `npm run android` with Android Studio and an emulator or device, or `npm run ios -- --device` on a Mac with Xcode. **Expo Go does not include the native MapLibre module.** Test lock-screen audio on a physical device with a native build. Use HTTPS or localhost for browser camera and location access.

### Optional services

Copy [`.env.example`](.env.example) to `.env` only if needed. Restart Expo after changes. Never commit `.env` or include API secrets in a public build.

| Setting | Purpose |
| --- | --- |
| `EXPO_PUBLIC_ASSET_BASE_URL` | Public media delivery URL. The Cloudinary example uses a literal `{kind}` placeholder. Without a URL, fresh installs use bundled previews and device speech. |
| `GEMINI_API_KEY` | Netlify Function secret. Also used by the local editorial quiz tool. Never put this in public variables. |
| `GEMINI_MODEL` | Optional server and editorial model override. |
| `EXPO_PUBLIC_AI_BASE_URL` | Native builds only: HTTPS Netlify origin, without a path. Set in `eas.json` for the included profiles. Web uses its own origin. |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER` | Local media uploader only. The folder is optional and must match the delivery URL. |

**Anything prefixed `EXPO_PUBLIC_` is readable in the client bundle.** Remove legacy public Gemini keys from local and hosted environments. Revoke previously bundled keys, including those in old deployments and installed builds.

### Configure the AI proxy

1. Create a fresh Google AI Studio key. In Netlify, open the project → Project configuration → Environment variables → Add a variable.
2. Set `GEMINI_API_KEY` as a secret with a production value and Functions scope (all scopes if necessary). Do not expose production secrets to untrusted previews. Never put the value in `netlify.toml`, source files or chat.
3. Deploy the web app and function together. Git-connected builds use [netlify.toml](netlify.toml). From a CLI linked to the correct site, run `npx expo export --platform web` then `netlify deploy --prod --dir=dist --functions=netlify/functions --no-build`. Redeploy after changing function variables.
4. Test the assistant and both opening and joining a discussion. The only client AI endpoint should be `POST /api/guide`. Without a server key it returns 503. The configured Netlify edge limit is 20 requests per IP per minute across all three actions. Schools may share an IP. Monitor Gemini usage and quotas. The endpoint also requires a signed-in session.

For local web testing, export the web app, then run `netlify dev` with a development-only server key in the local environment. Open the Netlify Dev URL. Expo alone and static-only hosts do not run Functions. Re-export after client changes.

### How AI is used

- **Guide assistant:** Gemini selects relevant passage IDs from the guide in the chosen language. The function validates the IDs and returns original excerpts with stop names or a fallback, not a generated history answer.
- **Classmate discussion:** Gemini generates a clearly labelled conversation between Khoa, Quân and Vy using stop material and reference excerpts. Students can join in. Generated dialogue can be wrong; it is not a historical source.

These features send relevant guide material and conversation context to Gemini. Do not enter personal information. Neither feature generates the live quiz or awards stamps.

## Repository map

The app uses Expo SDK 57, React Native 0.86, React 19, TypeScript, Expo Router, NativeWind and Zustand.

| Path | Contents |
| --- | --- |
| `app/` | Expo Router screens, navigation and web entry points |
| `components/`, `hooks/` | Shared UI, map markers, narration and proximity handling |
| `data/routes/`, `data/*-sources.ts` | Bilingual routes, stories, quiz banks and source records |
| `data/references/` | Generated source text for discussions, not reviewed narration |
| `lib/`, `store/`, `types/` | Location providers, media cache, AI clients, persistence and shared types |
| `constants/`, `global.css` | Interface strings, preview registry and design tokens |
| `assets/` | Bundled art and original media used to publish route downloads |
| `public/` | Static web files, landing assets, MapLibre workers and service worker |
| `netlify/functions/`, `server/`, `db/` | Authentication, account storage, quiz grading, gallery, moderation and server-only Gemini integration |
| `scripts/` | Validation, simulated walks, editorial tools and media publishing |

## Verify changes

```sh
npm run typecheck
npm run lint
npm run test:quiz
npm run test:assistant
npm run simulate
```

After exporting the web app, run `node --test scripts/test-postcards.cjs` with `playwright-core` and Chromium available (optional `CHROMIUM_PATH`). It uses local files, a synthetic camera and simulated account responses. For the server photo checks on Linux, put PostgreSQL `initdb` and `pg_ctl` on `PATH` and run `npx tsc -p tsconfig.scripts.json && node --test scripts/test-sharing.cjs` as a non-root user. This creates a throwaway socket-only database and mocks object storage. The assistant tests mock the network. The walk simulator checks both the replay track and a finer walking pace; it cannot verify physical coordinates. For changes to playback or the passport, also try a full walk → quiz → photo → reload on the target platform.

## Publish media and web builds

**Media:** Store Vietnamese readings at `assets/audio/<routeId>/<stopSlug>.vi.mp3`. The original 32 stops have recordings. The 11 additional stops use device speech in both languages and ship with the app, so they have no download button or remote pack. English always uses device speech. Without a recording, the app requests Vietnamese speech (vi-VN) and lets the device choose the voice. Devices without a Vietnamese voice may use an English accent. The app streams Vietnamese audio or plays a downloaded copy. Downloaded media is useful offline, but new map tiles, uncached content and AI still require a connection.

1. Run `npm run build-manifest` to stage photos, MP3s and per-route manifests in `.asset-dist/`. Review the reported counts and missing files.
2. Only if publishing to your own Cloudinary account, run `npm run upload-assets`. It uploads **all** staged files and overwrites matching public IDs. Set the public delivery URL printed by the script and rebuild the client.
3. Re-download existing offline routes after media changes. `lib/assets/audioPath.ts` keeps published recordings separate from older placeholder downloads.

**Web:** Run `npx expo export --platform web` and use **only `dist/`** as the static publish directory. Include the Netlify Function in the same deployment for AI support. Everything in `public/` is copied into that export. Before publishing a fork, review the landing page URL and QR code, the EAS project and app identifiers in `app.json`, and the media URLs in `eas.json`. `npm run apk` uses the EAS **preview** profile, not the development profile.

## Credits and reuse

See [LICENSE](LICENSE) for the included MIT notice. Do not assume it grants rights to third-party photographs, reference texts, logos or recorded voices. The [photo inventory](assets/images/stops/ATTRIBUTION.md) identifies images with unresolved permissions and share-alike requirements. Check redistribution rights, obtain recording consent and replace uncleared materials before publishing a copy. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), served by [OpenFreeMap](https://openfreemap.org/).
