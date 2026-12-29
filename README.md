<img src="public/icon-192.png" alt="Hue Guide logo" width="88" height="88">

# Hue Guide

**A bilingual audio walk through Huế, Vietnam, designed for secondary school students.** Listen to a story where it happened, answer three questions, and collect a stamp in a digital heritage passport. A simulated walk brings the same experience into the classroom.

[Open the guide](https://hue-guide.netlify.app/) · [Project overview](https://hue-guide.netlify.app/landing) · [Content guidelines](data/routes/AUTHORING.md) · [Photo credits](assets/images/stops/ATTRIBUTION.md)

## Choose a topic

The home selector opens History & Heritage by default. These five walks keep their maps, route downloads and arrival playback. The other four topics open **22 standalone stories**: Nature & Geography (3), Huế Cuisine (7), Culture & Arts (5) and Traditional Crafts (7). Tap a story to start device speech in the selected language without starting a walk. Voices depend on the device. Select the stamp counter to open the shared passport.

Each standalone story opens directly from a photographic postcard. Its [bundled image and licence](assets/images/preview/topics/ATTRIBUTION.md) are separate from the five downloadable walks. Context captions distinguish illustrative subjects from the places described. Maintain the matching credit in `constants/storyPhotos.ts` when changing an image.

Both formats use the listening and quiz rules below. The new stories add 132 fixed questions. The 54 stories share one passport, guide assistant and discussion service; only physical stops participate in GPS and simulation. The app reads standalone content from [data/collections](data/collections/), not the [editorial drafts](docs/content/).

## Try a walk

1. Choose a destination. **Sofa mode** is the default: play the simulated walk or jump to a stop. For an in-person visit, switch to real GPS in Settings and allow location access.
2. Approach a stop to start its story, or open it from the map and press play. Read along in Vietnamese or English and follow the source links.
3. Listen to at least **90%** of the story and answer **3 out of 3** questions correctly to earn a stamp. Each retry favors unseen questions from that stop’s bank and shuffles the answers. The same rules apply in the classroom.
4. Optionally add a souvenir photo. Progress and photos stay in the current browser or app installation; they do not sync between devices.

| Destination | Stops |
| --- | ---: |
| Đại Nội Huế | 8 |
| Đường Lê Lợi | 6 |
| Chùa Thiên Mụ | 5 |
| Lăng Vua Tự Đức | 7 |
| Lăng Vua Minh Mạng | 6 |

**Passport:** Select a topic to see stamp progress. Swipe between historical destinations or use the arrows. Tap an unearned seal to open its story, or an earned seal to add a souvenir. Saved photos appear in Memories. The newest award selects its page when opening the passport.

**Homepage:** Tap a journey photograph or its folded-map icon for the map. Swipe the row of stop photographs and tap one to start the tour there, or tap the panorama icon to start at the first stop. Gold checkmarks show earned stamps. The download icon reveals offline controls; the assistant is beside the language switch.

**Full-screen tour on web:** Choose **360°** on any of the five walks. Coverage: Đại Nội 8/8, Lê Lợi 6/6, Thiên Mụ 4/5, Tự Đức 6/7 and Minh Mạng 6/6. The car of Thích Quảng Đức and Chí Khiêm Đường use photos until suitable panoramas are verified. Some views are from nearby paths or courtyards, not the exact arrival coordinates. The player steps backward or forward; tap its title for the story and quiz, or the top counter to jump to a stop. The header quiz button unlocks at 90% listening and stays available on revisits. A gold checkmark marks an earned stamp. Opening the quiz pauses playback. When narration ends, the view stays in place. Take the quiz or choose the next stop. The last stop offers only the quiz. Pausing preserves the viewing angle. A transcript and map are available in the header. This virtual tour holds the separate simulated walk while open. Opening a panorama contacts Google using a fixed viewpoint, not the visitor’s GPS. No API key is needed. To add coverage, verify the scene and initial direction from Google Maps → Share → Embed a map and add the iframe URL by stable stop ID in `lib/panorama.ts`. Native builds retain the map and photos.

**Optional Google Earth files:** `npm run export-earth` creates the five standalone `docs/earth/*.kml` files. The lines show stop order, not walking directions.

**3D tour:** Tap **3D** on a walk’s map, then **Run** in Sofa mode. The camera follows the walker and settles on the narrated stop. Drag to explore (two fingers on mobile web), tap the location icon to follow again, or tap **2D** for the full route. These controls change the view, not playback or walking progress. Raised buildings use available OpenFreeMap heights, not verified reconstructions. Coverage varies. On Android and iOS, use a native build with MapLibre.

The five routes contain **32 stops and 231 prewritten questions**. The map uses MapLibre with OpenFreeMap tiles and OpenStreetMap data. **Keep the guide in the foreground for GPS arrivals.** The current location provider does not implement background geofencing. Coordinates marked `coordsVerified: false` still need on-site checks.

## Run locally

Use Node.js 24 LTS and npm. No API keys are required to try a simulated walk, read the stories, use device speech or earn stamps.

```sh
npm ci
npm run web
```

For a native build, install the [Expo SDK 57](https://docs.expo.dev/versions/v57.0.0/) platform prerequisites. Run `npm run android` with Android Studio and an emulator or device, or `npm run ios -- --device` on a Mac with Xcode. **Expo Go does not include the native MapLibre module.** Test lock-screen audio on a physical device with a native build. Use HTTPS or localhost for browser camera and location access.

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
4. Test the assistant and both opening and joining a discussion. The only client AI endpoint should be `POST /api/guide`. Without a server key it returns 503. The configured Netlify edge limit is 20 requests per IP per minute across all three actions. Schools may share an IP. Monitor Gemini usage and quotas; this endpoint is public, not authenticated.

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
| `netlify/functions/`, `server/` | AI endpoint, prompt construction, response filtering and Gemini requests |
| `scripts/` | Validation, simulated walks, editorial tools and media publishing |

## Verify changes

```sh
npm run typecheck
npm run lint
npm run test:quiz
npm run test:assistant
npm run simulate
```

The assistant tests mock the network. The walk simulator checks both the replay track and a finer walking pace; it cannot verify physical coordinates. For changes to playback or the passport, also try a full walk → quiz → photo → reload on the target platform.

## Publish media and web builds

**Media:** Store Vietnamese readings at `assets/audio/<routeId>/<stopSlug>.vi.mp3`. All 32 stops have recordings. English uses device speech. The app streams Vietnamese audio or plays a downloaded copy. Downloaded media is useful offline, but new map tiles, uncached content and AI still require a connection.

1. Run `npm run build-manifest` to stage photos, MP3s and per-route manifests in `.asset-dist/`. Review the reported counts and missing files.
2. Only if publishing to your own Cloudinary account, run `npm run upload-assets`. It uploads **all** staged files and overwrites matching public IDs. Set the public delivery URL printed by the script and rebuild the client.
3. Re-download existing offline routes after media changes. `lib/assets/audioPath.ts` keeps published recordings separate from older placeholder downloads.

**Web:** Run `npx expo export --platform web` and use **only `dist/`** as the static publish directory. Include the Netlify Function in the same deployment for AI support. Everything in `public/` is copied into that export. Before publishing a fork, review the landing page URL and QR code, the EAS project and app identifiers in `app.json`, and the media URLs in `eas.json`. `npm run apk` uses the EAS **preview** profile, not the development profile.

## Credits and reuse

See [LICENSE](LICENSE) for the included MIT notice. Do not assume it grants rights to third-party photographs, reference texts, logos or recorded voices. The [photo inventory](assets/images/stops/ATTRIBUTION.md) identifies images with unresolved permissions and share-alike requirements. Check redistribution rights, obtain recording consent and replace uncleared materials before publishing a copy. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), served by [OpenFreeMap](https://openfreemap.org/).
