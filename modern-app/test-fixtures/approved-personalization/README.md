# Approved personalized visual baseline

Approved on 2026-10-17 for the existing Sayed Zubair website with casing text **zubair 37**. Application source, CSS, branding, animations, configuration and dependencies were unchanged during this test repair.

Files:

- `export.tar.gz`: frozen production static export (103 files), including local images, font and audio. This is test data, not a live build directory.
- `baseline.json`: archive SHA-256, exact extracted-file inventory/hashes, protected UI/configuration hashes, source provenance hashes, all eleven routes and five viewport sizes. It also records the unchanged historical baseline locations.

The prior test compared the current site with `browser-results/personalization-baseline-export/`, which contains **james 64**, and paired old project routes with selected personalized routes. The casing uses the existing `justify-content: space-between` flex layout. At 1440px, the original player x position is 615.9375px and the approved position is 625.203125px: a 9.265625px shift caused by the longer approved branding. Both players are 274.640625px wide; casing dimensions match. The old test incorrectly demanded the original casing-dependent position.

The original export and `personalization-evidence/ui-baseline.json` remain unchanged for historical reference. They are not replaced or recaptured. The new test compares identical routes against this separately frozen approved snapshot.

From `modern-app/`:

```sh
npm run build
node scripts/test-personalization-visual.mjs
```

Set `BROWSER_EXECUTABLE_PATH` to an existing Chrome/Chromium executable when needed. `BROWSER_RESULTS_DIR` optionally changes the output directory; the default is ignored `browser-results/personalization-after/`. The host needs `tar` (available on macOS/Linux) to unpack the hash-verified fixture into a temporary directory, which the test removes on exit.

The test checks all **55 route/viewport combinations** (1440×900, 1024×900, 768×1024, 390×844, 320×740). Existing structure and style assertions are retained, as is the original **<1px** geometry tolerance. Every measured box now checks x/y/width/height on mobile and desktop. Exact expected/actual PNG hashes add a zero-tolerance screenshot check within the same browser run. Both exports are rendered sequentially in the same foreground page using Chromium software rendering (`--disable-gpu`), with consecutive identical screenshot captures required before comparison. This avoids Chromium background-tab raster differences for scaled pixel-art images without altering the application or relaxing pixel checks. The test waits for fonts, images and boot completion, uses reduced motion, blocks external HTTP and asserts the visible **zubair 37** casing, no music-control overlap, no horizontal overflow and all six project headings. The existing browser suite separately checks real animation/audio behavior.

The test has no snapshot-update mode and never builds a baseline from the current output during a test run. Archive or inventory corruption fails before comparison; route catalogue changes require explicit approval. For a future intentional visual/content change, review that change first, retain this fixture in version history, then capture a separately approved production export and deliberately refresh the archive, per-file hashes, source provenance and route/viewport metadata together. Baselines must not be updated to conceal an unexplained failure.

## Verification — 2026-10-17

- Production build, TypeScript, existing DOM tests, static export/resource guards and personalization/SEO/sitemap checks passed.
- Final visual suite: **55/55** passed, including exact PNG equality, structure/styles/geometry and visible **zubair 37** at all five supported widths.
- Existing browser suite: **91/91** passed, including audio decoding, animations, navigation, keyboard/lightbox, scrolling and desktop/mobile blocked-network interactions.
- Existing gallery suite: **20/20** passed on rerun. An initial concurrent run had one image-loading timing assertion failure; the gallery test and component were left unchanged.
- Negative control: the final visual test rejected a deliberate 2px player translation applied only to a temporary static-export copy, at its existing player-x assertion (625.203125 → 627.203125).
- All 40 application/configuration/package files and all 95 historical baseline files matched their pre-change SHA-256 hashes. No application sources or dependency manifests changed.
- Final visual/browser/gallery JSON records and expected/actual screenshots are under `/private/tmp/mahybe-visual-fix-20261017/{visual-software,browser,gallery-final}/`. The frozen approved fixture and its provenance are retained here independently of these temporary test outputs.

## Approved homepage portrait update — 2026-10-17

The user approved replacing the homepage avatar with the generated pixel portrait at its existing 160×160 display size. The baseline export now contains that portrait; CSS, layout, other content and protected hashes are unchanged. The preceding approved export and configuration are retained under `history/pre-avatar-20261017/`, separately from the untouched original-owner fixture. A clean isolated build, TypeScript, DOM and resource verification passed; the in-place build encountered stale Next-generated dev validator unused-import errors, so `.next/dev` and project configuration were left unchanged.

Post-avatar verification: **55/55** visual comparisons passed across 1440, 1024, 768, 390 and 320px, including the new homepage portrait and exact zubair 37 branding. Evidence: `/private/tmp/mahybe-avatar-20261017/visual/results.json`.

## Approved beach avatar replacement — 2026-10-17

The user approved replacing the suit avatar with the generated beach/Rubik’s-cube pixel artwork, cover-fitted to the same square responsive frame. The prior approved fixture/configuration remain under `history/pre-beach-avatar-20261017/`. The current snapshot reflects this explicit image change. An isolated production build, TypeScript and all-public-assets export verification passed.

Beach-avatar verification: **55/55** visual comparisons passed across all five widths. Evidence: `/private/tmp/mahybe-beach-avatar-20261017/visual/results.json`.
