<img src="public/icon-192.png" alt="Hue Guide logo" width="88" height="88">

# Hue Guide

**A bilingual audio walk through Huế, Vietnam, designed for secondary school students.** Listen to a story where it happened, answer three questions, and collect a stamp in a digital heritage passport. A simulated walk brings the same experience into the classroom.

[Open the guide](https://hue-guide.netlify.app/) · [Project overview](https://hue-guide.netlify.app/landing) · [Content guidelines](data/routes/AUTHORING.md) · [Photo credits](assets/images/stops/ATTRIBUTION.md)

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
