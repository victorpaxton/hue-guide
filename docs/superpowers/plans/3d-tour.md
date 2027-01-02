# Guided 3D tour Implementation Plan

**Goal:** Add the approved optional guided view on MapLibre web and native.
**Architecture:** Shared camera calculation and controls; platform adapters use existing map instances and OpenFreeMap data.
**Tech stack:** Expo SDK 57, TypeScript, MapLibre.

## Global Constraints
Preserve the existing upgrade workspace, walk and audio state. No deploy or new app dependencies.

## Review Focus
Check first fix, jitter, off-route fixes, camera release after gestures, reduced motion and 2D reset.

### Task 1: Camera rules
- [x] Add failing camera assertions to scripts/simulate-walk.ts, implement lib/tourCamera.ts, run npm run simulate.
### Task 2: Map integration
- [x] Connect shared controls and camera hook to both RouteMap renderers. Use real building height properties and localized labels.
### Task 3: Verify
- [x] Test web mode changes and gestures in Chromium, run typecheck, lint, simulation, web export and document device checks.
