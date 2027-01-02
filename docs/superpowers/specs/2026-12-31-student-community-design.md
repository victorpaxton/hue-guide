# Hue Guide: accounts, explorer footprints and shared postcards

Approved scope · 31 December 2026 · Responsive web only; native account integration is deferred.

## Purpose and scope

Let students keep their own learning record across devices and see how others explored the same story. Celebrate the place, not the highest score. Use one signed-in community for all 54 stories. No new bottom tab, leaderboard, collective goals, comments, likes, follower lists, classroom management or teacher dashboard.

### Approaches

- **A. Dấu chân khám phá** shows the number of distinct students who earned each stamp. Simple, but counts don't show what people noticed.
- **B. Huế qua mắt chúng mình** adds optional student photographs to each story. More personal, but requires private storage, consent and review.
- **C. A collective passport** would add a separate set of shared goals. Deferred to keep the focus on each place.

The chosen scope is **A + B**, mandatory sign-in to start exploring, Neon Postgres, no guest play and no import of existing device progress. The technical choices and safeguards below are proposed implementation details.

## What students experience

- The wallpaper and five topic collections remain browsable. The signed-out passport preview offers **Đăng nhập** and **Đăng ký** instead of revealing device progress. No guest option. A valid session is sufficient; don't prompt for every stop.
- Selecting a stop, map, 360° tour, standalone story, passport or learning tool while signed out opens sign-in **before** starting narration, tracking or a simulation. Keep the intended destination using an allowlisted screen and known route/stop ID. On success resume that action once, not always the first stop. Cancel returns to browsing. Guard deep links and the playback provider as well as taps. This gates app activity; the static educational content isn't confidential.
- Email/password registration, email verification, login and password recovery. Offer Google when configured. Use an optional nickname and preset avatar, never an email address or Google profile photo as a community identity. Settings offers logout. All registrations, including Google, create a `STUDENT`; only the operator can provision `TEACHER` against an existing verified identity. No role selector, embedded teacher password or additional teacher permissions.
- Preserve automatic narration, both walking modes, bilingual content and existing quiz flow. Keep private progress across devices for the same account. A fresh account starts empty. Never read anonymous stamps into a profile, upload old photos or erase the legacy store.
- Display a compact count on story details and a small community control in the tour, opening the same postcard gallery without leaving the stop. Show the gallery link after earning a stamp too. Preserve immediate narration and the existing map and panorama actions. Keep counts separate from personal progress.

Example for Ngọ Môn (illustrative totals):

> **Dấu chân khám phá**
>
> 128 bạn đã nhận dấu · 36 ảnh được chia sẻ
>
> **Huế qua mắt chúng mình** → Xem ảnh

Each account contributes at most once to the stamp count. It measures learning, not physical presence. A retake, re-login, second device or photo submission cannot increment it. Show only approved photos in a rotating selection of postage-style prints with no ranking, public identity, timestamp or location trail. Empty galleries invite a first contribution; unavailable totals aren't shown as zero. Use Vietnamese and English strings throughout.

## Records and boundaries

Use the existing Netlify Functions boundary for application data. Prefer Neon's managed Better Auth over writing a password system, and Neon private Object Storage in Singapore over database image blobs or the public media delivery path. Validate sessions server-side on every protected operation. Derive user identity from that session, not request fields. Keep database, storage and provider secrets server-only. Use a restricted database role for runtime, a separate operator connection for schema changes and manual provisioning. Never use the shared owner credential from chat.

The first migration creates application tables separately from Neon's managed auth schema. No changes to existing guide content or IDs.

| Record | Minimum information and rules |
| --- | --- |
| Profile | One per verified auth identity; default student role, optional nickname and avatar. No client role writes. |
| Story progress | One per account and stable story ID; listening eligibility, first/last exploration, last in-person arrival if any. Distinguish GPS arrival from simulation, virtual and standalone use. Never persist coordinates, movement paths or raw GPS fixes. |
| Quiz result | Account, story, unique attempt ID, server-graded score and completion time. Results are private. |
| Stamp | Unique account/story pair, first earned date. Record only after the existing 90% listening threshold and a perfect three-question attempt. |
| Souvenir | Owner, stamp, random private object key, revision, sharing consent and review state. At most one current photo per stamp. Never expose storage credentials or permanent public links. |

Use the existing fixed bank, option shuffling and retry history. Submit question and chosen option identities, not a claimed score. The server checks eligibility, validates distinct questions against that story and grades the answers. Validate reported listening progress against a playback session and elapsed time; this is not proof of physical attendance or attention. Insert the result and award atomically and idempotently. Aggregate only confirmed student stamps and approved photos. Protect reads, writes and uploads with authorization, limits, bounded input and no-store responses. Don't cache authenticated traffic or auth callbacks in the service worker.

## Private photos and sharing

The stamp is earned first. Skipping, denying camera access or a failed save never costs the stamp. **Lưu vào hộ chiếu** saves privately; **Chia sẻ khoảnh khắc** is a separate, unselected action for an earned stamp. Explain the audience, request heritage-only imagery without identifiable people or personal details, and require the applicable school/guardian consent process before enabling submissions for minors. Never upload or share pre-account souvenirs.

Validate image type, dimensions and size, re-encode to remove location and other metadata, and store in a private bucket. Keep the previous souvenir until the replacement succeeds. A submission starts pending. A designated operator uses a local, operator-only command to view the pending queue, preview a submitted revision and approve or reject that exact revision. No teacher tools or shared teacher credentials are needed. Only approved versions are visible to signed-in members. Allow owners to withdraw and members to report an image for review. Store one report per member and revision without free text, and surface reported revisions to the operator for removal or dismissal. Withdrawals, replacement, deletion and account removal immediately remove gallery access; a replacement needs fresh consent and review. Keep rejected/withdrawn originals private unless deleted by the owner. Default sharing off until consent and review are operational.

## Shared devices and interruptions

Scope cached progress, pending actions and local filenames to the authenticated account. Keep device preferences and downloaded route media independent. Use secure web sessions, never password storage in Zustand. Sign-out or session expiry stops playback and location updates, clears personal views and in-memory conversations, and prevents stale requests or other open tabs from repopulating them. Never use the current global photo deletion routine for an account reset.

An already signed-in student with a valid session can use downloaded stories during a network interruption. Keep pending progress account-specific; confirm awards with the server before counting or sharing. A new login or renewal requires connectivity. Handle upload failures explicitly and retry without duplicate records. A reset requires confirmation and is limited to that account; deletion also removes the associated photos and community contributions.

## Setup and delivery

1. Rotate the exposed database password. Configure a restricted app role, managed auth and trusted origins, production email delivery and optional Google OAuth in Neon. Use a private bucket. Keep secrets in server-only environment settings. No remote changes as part of design review.
2. Build the account gate and per-account passport first, then unique footprint counts and finally opt-in moderated postcards. No new automated test suite requested. Check existing build tooling and manually review login return, shared-device isolation, duplicate attempts, moderation and offline recovery before rollout.
3. Before opening registration to students, confirm the school's consent, retention, deletion and moderation process. Do not publish, deploy or apply a live migration without authorization.

References: [Neon auth production setup](https://neon.com/docs/auth/production-checklist), [Google OAuth](https://neon.com/docs/auth/guides/setup-oauth), [private storage](https://neon.com/docs/storage/user-files), [storage regions](https://neon.com/docs/storage/overview).
