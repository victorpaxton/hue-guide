# Student Community Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Require login for exploration and share unique stamp totals and moderated postcards.

**Architecture:** Keep Neon session verification, SQL, grading and private image access in Netlify Functions. Scope the Expo state to one verified account, queue offline learning events and resume the selected screen after login.

**Tech Stack:** Expo SDK 57, Zustand, Managed Better Auth REST, Neon Postgres and private S3-compatible storage.

**Spec:** `docs/superpowers/specs/2026-12-31-student-community-design.md`

## Global Constraints

- Browser and native, bilingual strings, no new tab, no guest playback or import.
- Never register a teacher from client data. Never log credentials, GPS coordinates, or student images.
- No new automated tests per request. Use existing checks and manual local verification; no commits, production writes or deploys.

## Review Focus

- Signed-out deep links must not play before sign-in.
- Account changes must not replay another student's queue.
- Retries and duplicate requests must not double-count stamps.
- Replacement photos must not inherit approval.
- Expired sessions and provider failures must not look like fresh progress.

---

### Task 1: Identity and session boundary
- [x] Create `db/001-community.sql` with isolated app schema, constrained profiles, events, progress, attempts, stamps, photos and reports; validate locally on PostgreSQL.
- [x] Implement `server/session.ts` and `netlify/functions/session.ts` for verified sessions, email OTP, Google verifier exchange, logout and protected requests. Separate 401 from provider outages.
- [x] Build `lib/accountApi.ts`, `components/AccountGate.tsx`, `components/SignIn.tsx`, integrate `app/_layout.tsx`, `app/index.tsx`, `public/sw.js` and `netlify.toml`. Manually open a signed-out deep link and check it stays silent.

### Task 2: Private learning record
- [x] Implement `server/progress.ts` and `netlify/functions/community.ts` with account-scoped snapshots, validated listening, atomic grading and deduplication. Check a duplicate pass yields one stamp.
- [x] Connect `store/appStore.ts`, `components/NarrationProvider.tsx`, `hooks/useProximity.ts`, `app/check/[id].tsx` and `app/settings.tsx`. Check re-login, expired sessions, two users and offline replay.

### Task 3: Community and photos
- [x] Implement `server/photos.ts` and `scripts/moderate.ts` with private image processing, conditional revision updates and an operator-only review flow. Check that withdrawal/replacement blocks prior access.
- [x] Update `app/photo/[id].tsx`, `app/(tabs)/passport.tsx` and add `components/Community.tsx` in story, tour and reward screens. Check no unapproved image appears and photo failure preserves a stamp.

### Task 4: Delivery
- [x] Document settings, operator access and rollout in `.env.example` and `README.md`. Run `npm run typecheck`, `npm run lint`, existing relevant scripts, static export and secret scan. Record any unverified provider/device work.
