# Four walks photography implementation plan

Use executing-plans in the current upgrade checkout (depends on uncommitted routes).

- [x] Inspect Commons file pages and photo subjects. Resize verified licensed originals into existing paths in assets/images/preview; record file, credit, license and edits. Preserve unmatched artwork.
- [x] Check Google Maps Share embeds against the twelve stops. First update scripts/simulate-walk.ts and scripts/test-postcards.cjs for verified coverage and mixed stills, run them red, then register views in lib/panorama.ts. Keep existing Earth links and speech.
- [x] Check phone framing and playback, refresh README, run typecheck, lint, quiz, assistant, simulation, web export and browser tests. No upload.
