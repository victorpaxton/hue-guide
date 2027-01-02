# Student accounts and postcard gallery (web)

The app uses same-origin Netlify Functions, Neon Managed Better Auth, Postgres and a **private** Neon Object Storage bucket. Guests can explore stops, maps and tours and take practice quizzes. A student must log in to use a passport, photos, Activities or AI features. This is an application gate: the bundled stories, answer banks and public media are not confidential. This release targets responsive web, not native login.

## Configure a development environment first

1. Rotate any previously shared credentials in Neon. Use a separate development branch and synthetic accounts. Copy missing settings from `.env.example` into the ignored local `.env`, without overwriting existing media settings. Never paste a connection URL into a tracked file or terminal command. The owner connection is only for migration.
2. Put the **direct** owner connection URI in `MIGRATION_DATABASE_URL` locally. Run `npm run db:setup` once (or run [the SQL](../db/001-community.sql) in Neon's SQL editor). It creates the `hue` schema, eight tables, a cleanup trigger and the no-login `hue_app` role in one transaction. The command lists tables instead of reapplying when the schema exists. Remove the owner URI from local configuration afterward. Do not run it as part of a build.
3. For a new installation, provision a non-owner Postgres login `hue_runtime` and grant it `hue_app` using `GRANT hue_app TO hue_runtime;`. Follow [Neon's restricted-role procedure](https://neon.com/docs/manage/roles#create-a-restricted-role-without-exposing-its-password) rather than creating an administrative console role. Neon rejects client-hashed passwords, including psql's `\password`, at commit. Use this login's TLS **pooled** URI for `DATABASE_URL`. Do not grant access to `neon_auth` or expose the `hue` schema through a client Data API. Never give the runtime role permission to change member roles.
4. In Neon, enable **Better Auth** on this branch. Copy its Auth URL (including the auth path) into `NEON_AUTH_BASE_URL`. Set `APP_ORIGIN` to the exact application origin, no path, e.g. `http://localhost:8888` for Netlify Dev or `https://hue-guide.netlify.app` for production, and add it as a trusted origin. Enable email/password, **required verification using codes**, the Email OTP plugin and revoke sessions on password reset. The app uses codes for email verification only and does not provide password recovery. Configure production email delivery before inviting students. Disable localhost on production. See [Neon's checklist](https://neon.com/docs/auth/production-checklist).
5. Optional Google sign-in: [configure Google's web OAuth credentials in Neon](https://neon.com/docs/auth/guides/setup-oauth). Register the exact Neon callback URL ending in `/callback/google` with Google, not the app URL. Use your own OAuth client in production. Set `HUE_GOOGLE=true` only once configured. Netlify holds the short-lived challenge and session using HttpOnly cookies. The browser returns to the original story; no application password is stored in Postgres by Hue Guide.
6. Create a **private** bucket in [Neon Object Storage](https://neon.com/docs/storage/user-files). Set `HUE_STORAGE_ENDPOINT` to the branch's S3 endpoint without the bucket path, `HUE_STORAGE_REGION` to its AWS region, and `HUE_STORAGE_BUCKET` to the bucket name. Map the branch's read/write access key ID and secret to `HUE_STORAGE_KEY` and `HUE_STORAGE_SECRET`. These credentials can reach other buckets on the same branch: use a dedicated environment. Set up reporting and consent procedures before launch.
7. Use Node 24 and `npm ci`, then `npx expo export --platform web` and `netlify dev`. Open the Netlify Dev origin (not the Expo-only server). Use localhost or HTTPS for the camera, location and browser UUIDs. For deployment, configure the app variables as production **Functions** variables only, never `EXPO_PUBLIC_*`. Don't copy the migration URI or production secrets to previews. Deploy the static build and all functions together only after setup. Check sign-up, verification, recovery, Google return, two accounts on a shared browser, a complete quiz, and image withdrawal on the deployed origin.

## Returning visits and local data

The server verifies the session on every load. For a matching member, the browser can display the last server-confirmed passport (up to 24 hours old) from local storage while the latest state loads. Only one snapshot is retained; it contains progress, profile fields and photo references, not credentials or image data. Guest sessions never load it. A reset or session clear discards the snapshot. Pending events remain separate by account and generation, and the server still grades every signed-in attempt.

Private souvenir photos and the current portrait use versioned IndexedDB keys under the passport generation. Logging out clears that private database. Activities pages and galleries are kept in memory for five minutes; manual refresh or a successful local publication, edit or deletion invalidates them. Shared student photos stay in memory for at most 30 seconds. Opening a gallery still checks the server for the visible revisions. Reporting or changing a photo clears that memory cache.

Repeated focus events within a minute of fresh passport data skip the read. Reconnecting can still trigger a refresh. Storage failures fall back to network requests. This is not offline sign-in. On shared devices, sign out before handing the device to someone else.

## Profile photos (web)

Apply [005-avatar.sql](../db/005-avatar.sql) once as owner after the base schema and before deploying the new functions. Existing numeric icon preferences remain in the database but the app now defaults to a silhouette. Tap the camera badge to preview a JPG, PNG or WebP up to 12 MB. Save profile to commit a replacement or removal. The private 192×192 JPEG lives on the member row, not in the shared gallery. The passport contains only its revision ID. Signing in on another device retrieves the saved photo.

## Activities (web)

For both existing and new databases, run [002-activities.sql](../db/002-activities.sql), [003-activity-articles.sql](../db/003-activity-articles.sql) and [004-activity-authors.sql](../db/004-activity-authors.sql) **once each as owner** after the base schema, before deploying the client and functions. Run only missing migrations, in order. `npm run db:setup` installs only the base schema.

All signed-in members can open **Hoạt động** on the home fan. Only accounts with the existing `TEACHER` role below can publish. Reopen or refresh the board after a role change. Posts include the teacher’s current nickname (or a generic teacher label), publication date, a headline (160 characters), up to 4,000 characters of text and up to ten photos. The first is the cover; others load on opening the article. Images are resized and stored as metadata-stripped JPEGs (up to 300 KB each) in Postgres, not the student gallery. Existing posts keep their original text and cover. Account deletion cascades to posts. A teacher can open their own article and use the pencil to edit the headline, text and photos, or the trash icon to permanently delete the article and photos after confirmation. Older posts without a headline need one on edit. Editing preserves the original date and feed position. Refresh before retrying if another session changed the post. Demotion removes publishing, editing and deletion rights without deleting previous posts.

## Student records

A verified identity is keyed by provider ID, not email. The first session inserts a `STUDENT`. For a teacher, manually create or verify the account in Neon, have them sign in once and, using a privileged connection, run:

```sql
UPDATE hue.members SET role='TEACHER' WHERE id='<verified auth user ID>' RETURNING id,role;
```

There is no client role selection or teacher dashboard. Teacher stamps don't contribute to student totals.

Guests can use maps, GPS, simulation, tours, narration and practice checks. At 90% playback, a guest can practice in the current session. Guest events are never queued, sent or merged. A refresh or account change ends guest progress. Signing in from a practice result reopens the story; the account must satisfy the normal listening and quiz checks. A fresh login never imports the legacy anonymous passport. Signed-in devices fetch the account's book and keep unsent activity separate by member and reset generation. Network interruptions during a session can delay awards. A start first received after reconnect must still pass the server's elapsed-time check. A new page load or expired session requires connectivity. The server grades original option indices and enforces three distinct questions, 90% reported progress, a plausibly timed playback and one stamp per student/story. This is an educational activity, not tamper-proof evidence of attention or attendance. GPS arrivals, simulations and opens are distinct; no GPS coordinates are sent to the account API. Counts include virtual learning. Never infer physical visits from stamps.

## Photography, consent and moderation

**Save and share now** publishes immediately to **all signed-in members**, not just one classroom. No configuration flag or prior approval is required. The database state `approved` means visible, not reviewed. Only share pictures of heritage without identifiable people or personal information. Establish consent, deletion and retention procedures, obtain required permissions and assign someone to respond to reports before launch.

Students can always save privately or skip the camera without losing the stamp. Sharing an existing private photo requires confirmation. Each replacement requires a fresh choice. Withdrawing a photo prevents future reads by other members but cannot recall copies they already saved.

A report moves a visible revision to pending immediately. Use `restore` to restore it or `reject` to keep it out of the gallery. Withdrawing a reported photo does not let the owner republish the same revision instantly. They can take a new photo.

Run these locally on a trusted machine with the matching database and storage settings. Do not give students shell or database access. Review only reported revisions.

```sh
npm run moderate -- list
npm run moderate -- preview REVISION
npm run moderate -- restore REVISION CONSENT
npm run moderate -- reject REVISION CONSENT
npm run moderate -- cleanup
```

Replace REVISION and CONSENT with values from the queue/preview. Delete the private temporary JPEG after review. Use `reject` to keep an inappropriate photo hidden. Consent tokens prevent restoration after withdrawal. Only an exact approved revision can be read by other members. The service decodes and re-encodes JPEGs to remove metadata. Private browser previews use a separate IndexedDB namespace; legacy device photos are not uploaded.

Resetting progress is account-wide and retains the login. For a verified account deletion request, revoke/delete the identity in Neon Auth and remove that exact ID from `hue.members` using a privileged connection. Cascades delete its learning data and remove gallery access. Deletion, reset and replacement queue private objects for storage removal. Run `cleanup` after resets/deletions and periodically until zero remain (up to 100 per call); retry after any storage outage. Clear local site data on shared devices after use.
