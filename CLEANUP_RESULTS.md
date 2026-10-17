# Controlled cleanup results — 2026-10-17

Approved cleanup is complete. Application/UI/CSS/content/Cloudinary/configuration/package/test source bytes and active visual-test baselines are unchanged. Existing uncommitted user edits remain preserved. Nothing was staged or committed. All normal build and interaction checks pass. The historical visual regression script has a pre-existing failure reproduced against the preserved pre-cleanup export; fresh before/after captures are pixel-identical.

## Exact deletions

Only these three files were deleted as confirmed-unused metadata:

| Exact file | Bytes |
| --- | ---: |
| `.DS_Store` | 6,148 |
| `modern-app/.DS_Store` | 8,196 |
| `mahybe.com/.DS_Store` | 6,148 |

The approved `mahybe.com/` directory was removed after confirming it contained only that Finder metadata file. Total metadata removed: **20,492 bytes**. `.next/`, `out/`, `tsconfig.tsbuildinfo`, `node_modules/` and `.git/` were kept. Build/typecheck regenerated their normal outputs; no manual cache/output deletion was performed.

## Durable archive and exact archived files

- Location: `/Users/zubair/Desktop/mahybe-cleanup-archive-20261017/`.
- [Archive index](../mahybe-cleanup-archive-20261017/ARCHIVE_INDEX.md).
- [Exact per-file mapping and SHA-256 manifest](../mahybe-cleanup-archive-20261017/archive-manifest.json): **634 files under 113 approved paths**, **157,638,659 original bytes (150.34 MiB)**.
- Archive: `historical-archive.tar.gz`; member names are `payload/<original repository path>`. Each member was read back and its SHA-256 verified before removing any original. The durable archive copy and backup files were also verified against SHA256SUMS.json.
- Archive SHA-256: `b780ec786cdb3111d374fdfbbf17e621460e7236dd43ee49009815f57b7b0b85`.
- The durable directory also contains the full pre-audit working-files backup, uncommitted/staged patches, HEAD, approved manifest, protected-file hashes, pre-cleanup static export and pre-cleanup browser/gallery screenshots. Recovery does not depend on temporary storage.
- Fresh post-cleanup browser/gallery evidence, pixel comparisons, test summary and both historical visual failure reports are preserved in [verification-after/](../mahybe-cleanup-archive-20261017/verification-after/). The freshly generated visual failure report at the approved `modern-app/personalization-evidence/visual-comparison.json` path was copied and hash-verified there before removing that generated output again.

The following are the exact approved archived roots. The JSON manifest above enumerates every individual file and its archived member/hash.

| Exact original path | Original file bytes |
| --- | ---: |
| `CLEANUP_REPORT.md` | 19,502 |
| `DELETION_MANIFEST.json` | 2,657 |
| `DELETION_MANIFEST.md` | 2,230 |
| `HTTRACK_DELETION_MANIFEST.md` | 2,244 |
| `HTTRACK_REMOVAL_AUDIT.json` | 20,199 |
| `HTTRACK_REMOVAL_AUDIT.md` | 13,918 |
| `verification-after-httrack` | 15,262,576 |
| `modern-app/RECONSTRUCTION.md` | 14,211 |
| `modern-app/lib/reference-inventory.json` | 8,644 |
| `modern-app/retained-reference-assets` | 2,353,104 |
| `modern-app/personalization-evidence/completion.json` | 2,263 |
| `modern-app/personalization-evidence/visual-comparison.json` | 1,224,583 |
| `modern-app/browser-results/casing-brand-1024.png` | 174,140 |
| `modern-app/browser-results/casing-brand-1440.png` | 201,039 |
| `modern-app/browser-results/casing-brand-320.png` | 101,786 |
| `modern-app/browser-results/casing-brand-390.png` | 112,711 |
| `modern-app/browser-results/casing-brand-768.png` | 175,838 |
| `modern-app/browser-results/clicks` | 16,078,161 |
| `modern-app/browser-results/comparison-sheet-1024.png` | 714,917 |
| `modern-app/browser-results/comparison-sheet-1440.png` | 760,070 |
| `modern-app/browser-results/comparison-sheet-320.png` | 268,108 |
| `modern-app/browser-results/comparison-sheet-390.png` | 367,258 |
| `modern-app/browser-results/comparison-sheet-768.png` | 584,104 |
| `modern-app/browser-results/final` | 30,606,987 |
| `modern-app/browser-results/gallery` | 2,191,124 |
| `modern-app/browser-results/interaction-debug` | 96,466 |
| `modern-app/browser-results/interaction-recheck` | 99,274 |
| `modern-app/browser-results/lightbox-fixed` | 2,690,938 |
| `modern-app/browser-results/lightbox-recheck` | 2,371,067 |
| `modern-app/browser-results/modern-1024-hire.png` | 196,923 |
| `modern-app/browser-results/modern-1024-home.png` | 255,997 |
| `modern-app/browser-results/modern-1024-projects-bearly-fit.png` | 227,585 |
| `modern-app/browser-results/modern-1024-projects-daily-diamond.png` | 236,558 |
| `modern-app/browser-results/modern-1024-projects-sosa.png` | 241,082 |
| `modern-app/browser-results/modern-1024-projects.png` | 217,300 |
| `modern-app/browser-results/modern-1024-resume.png` | 238,178 |
| `modern-app/browser-results/modern-1440-hire.png` | 227,929 |
| `modern-app/browser-results/modern-1440-home.png` | 297,736 |
| `modern-app/browser-results/modern-1440-projects-bearly-fit.png` | 263,227 |
| `modern-app/browser-results/modern-1440-projects-daily-diamond.png` | 269,934 |
| `modern-app/browser-results/modern-1440-projects-sosa.png` | 286,613 |
| `modern-app/browser-results/modern-1440-projects.png` | 276,088 |
| `modern-app/browser-results/modern-1440-resume.png` | 278,458 |
| `modern-app/browser-results/modern-320-hire.png` | 130,252 |
| `modern-app/browser-results/modern-320-home.png` | 609,051 |
| `modern-app/browser-results/modern-320-projects-bearly-fit.png` | 400,257 |
| `modern-app/browser-results/modern-320-projects-daily-diamond.png` | 251,886 |
| `modern-app/browser-results/modern-320-projects-sosa.png` | 584,943 |
| `modern-app/browser-results/modern-320-projects.png` | 228,690 |
| `modern-app/browser-results/modern-320-resume.png` | 1,390,895 |
| `modern-app/browser-results/modern-390-hire.png` | 133,055 |
| `modern-app/browser-results/modern-390-home.png` | 662,012 |
| `modern-app/browser-results/modern-390-projects-bearly-fit.png` | 407,863 |
| `modern-app/browser-results/modern-390-projects-daily-diamond.png` | 259,348 |
| `modern-app/browser-results/modern-390-projects-sosa.png` | 594,065 |
| `modern-app/browser-results/modern-390-projects.png` | 223,862 |
| `modern-app/browser-results/modern-390-resume.png` | 1,377,622 |
| `modern-app/browser-results/modern-768-hire.png` | 200,276 |
| `modern-app/browser-results/modern-768-home.png` | 277,312 |
| `modern-app/browser-results/modern-768-projects-bearly-fit.png` | 251,722 |
| `modern-app/browser-results/modern-768-projects-daily-diamond.png` | 260,286 |
| `modern-app/browser-results/modern-768-projects-sosa.png` | 260,641 |
| `modern-app/browser-results/modern-768-projects.png` | 227,326 |
| `modern-app/browser-results/modern-768-resume.png` | 242,582 |
| `modern-app/browser-results/pdf-false-1440.html` | 174 |
| `modern-app/browser-results/pdf-false-1440.png` | 391,112 |
| `modern-app/browser-results/pdf-false-390.html` | 174 |
| `modern-app/browser-results/pdf-false-390.png` | 153,246 |
| `modern-app/browser-results/pdf-recheck` | 1,197,412 |
| `modern-app/browser-results/pdf-true-1440.html` | 174 |
| `modern-app/browser-results/pdf-true-1440.png` | 391,112 |
| `modern-app/browser-results/pdf-true-390.html` | 174 |
| `modern-app/browser-results/pdf-true-390.png` | 153,246 |
| `modern-app/browser-results/personalization-after` | 29,211,211 |
| `modern-app/browser-results/personalization-before` | 16,078,395 |
| `modern-app/browser-results/personalization-disabled-cv` | 5,937,474 |
| `modern-app/browser-results/personalization-gallery` | 2,191,408 |
| `modern-app/browser-results/reference-1024-hire.png` | 196,313 |
| `modern-app/browser-results/reference-1024-home.png` | 254,656 |
| `modern-app/browser-results/reference-1024-projects-bearly-fit.png` | 226,869 |
| `modern-app/browser-results/reference-1024-projects-daily-diamond.png` | 235,264 |
| `modern-app/browser-results/reference-1024-projects-sosa.png` | 239,876 |
| `modern-app/browser-results/reference-1024-projects.png` | 216,895 |
| `modern-app/browser-results/reference-1024-resume.png` | 237,175 |
| `modern-app/browser-results/reference-1440-hire.png` | 227,961 |
| `modern-app/browser-results/reference-1440-home.png` | 297,416 |
| `modern-app/browser-results/reference-1440-projects-bearly-fit.png` | 262,310 |
| `modern-app/browser-results/reference-1440-projects-daily-diamond.png` | 269,697 |
| `modern-app/browser-results/reference-1440-projects-sosa.png` | 286,191 |
| `modern-app/browser-results/reference-1440-projects.png` | 274,643 |
| `modern-app/browser-results/reference-1440-resume.png` | 274,604 |
| `modern-app/browser-results/reference-320-hire.png` | 130,957 |
| `modern-app/browser-results/reference-320-home.png` | 609,855 |
| `modern-app/browser-results/reference-320-projects-bearly-fit.png` | 401,715 |
| `modern-app/browser-results/reference-320-projects-daily-diamond.png` | 253,314 |
| `modern-app/browser-results/reference-320-projects-sosa.png` | 587,136 |
| `modern-app/browser-results/reference-320-projects.png` | 228,767 |
| `modern-app/browser-results/reference-320-resume.png` | 1,397,189 |
| `modern-app/browser-results/reference-390-hire.png` | 133,810 |
| `modern-app/browser-results/reference-390-home.png` | 662,125 |
| `modern-app/browser-results/reference-390-projects-bearly-fit.png` | 409,808 |
| `modern-app/browser-results/reference-390-projects-daily-diamond.png` | 261,383 |
| `modern-app/browser-results/reference-390-projects-sosa.png` | 597,227 |
| `modern-app/browser-results/reference-390-projects.png` | 224,121 |
| `modern-app/browser-results/reference-390-resume.png` | 1,384,656 |
| `modern-app/browser-results/reference-768-hire.png` | 200,319 |
| `modern-app/browser-results/reference-768-home.png` | 276,965 |
| `modern-app/browser-results/reference-768-projects-bearly-fit.png` | 251,174 |
| `modern-app/browser-results/reference-768-projects-daily-diamond.png` | 259,316 |
| `modern-app/browser-results/reference-768-projects-sosa.png` | 259,983 |
| `modern-app/browser-results/reference-768-projects.png` | 226,855 |
| `modern-app/browser-results/reference-768-resume.png` | 242,374 |
| `modern-app/browser-results/results.json` | 426,755 |

## Documentation changes

`modern-app/README.md` now links to the external archive instead of removed reconstruction/HTTrack records and describes the preserved active baselines. `modern-app/PERSONALIZATION.md` retains all current requirements and adds an archive note for historical paths. `CLEANUP_CANDIDATES.md` records the restricted approval and links to these results; its original approved copy is preserved externally. This report is the only additional maintenance document.

## Verification

| Check | Result |
| --- | --- |
| Production build and TypeScript | Passed |
| Existing DOM interaction tests | Passed |
| Static export/resource verification | Passed: 11 routes, 37 local resources/links, every public asset referenced |
| Personalized content, canonical/Open Graph/Person, sitemap | Passed: all 11 routes |
| Production HTTP and OS-enforced offline HTTP | Passed: 11 pages, 26 HTTP resources, audio ranges, themed 404 |
| Browser suite | Passed: 91/91; all routes at 1440, 1024, 768, 390 and 320px; zero unexpected errors |
| Audio, startup/navigation animation, keyboard/focus/lightbox, scrolling, responsive controls | Passed within browser suite; desktop/mobile normal and blocked external HTTP |
| Gallery suite | Passed: 20/20 fixture checks; loading/failures/offline/viewer/grid/focus |
| Fresh before/after visual comparison | Passed: 55/55 route/width PNGs have identical RGB pixels and dimensions |
| Exact casing branding | Passed: zubair 37 on all 11 exported routes; unchanged in all five-width captures |
| Protected source/public/config/package/test/fixture hashes | Unchanged |
| Existing historical visual regression script | FAILED before and after cleanup: .player x changed |

### Existing historical visual test failure

`node scripts/test-personalization-visual.mjs` fails at its `.player x changed` assertion when comparing the saved original fixture to the approved personalized portfolio. The fixture contains `james 64`; the current approved casing contains `zubair 37`. Running the identical test against the durable pre-cleanup export reproduces the identical failure. Both failure JSON records are retained externally. No assertion, tolerance, UI or branding was changed to make the test pass.

The test inputs were kept and their hashes match. No cleanup-affected source or baseline file required restoration. The 55 fresh pre/post-cleanup route screenshots are pixel-identical. Thus cleanup introduced no visual difference, while the historical test remains a reported maintenance issue. Repairing/rebaselining that test is outside this cleanup scope.

The first build command was issued at the repository root, which has no package.json; it was rerun successfully from modern-app/. This was a command-location error, not an application verification failure.

Production Cloudinary remains intentionally unconfigured. Controlled fixtures verify integration behavior; actual account delivery cannot be verified until the user supplies configuration. Installed Chrome was used through the existing BROWSER_EXECUTABLE_PATH setting; dependencies and browser installations were unchanged.

## Final size

Entire repository: **669,292,108 file bytes (638.29 MiB)**. `modern-app/`: **644,821,498 file bytes (614.95 MiB)**. The original audit measured 826,620,751 file bytes; the current working tree is smaller by approximately **150.04 MiB**. Cache/export regeneration and the retained audit/results documents account for differences from the raw archive payload size.

Sizes include Git history, installed dependencies and regenerated build/export outputs. Archiving moves files out of the working tree; the durable archive/backups still occupy disk. Historical tracked files also remain recoverable through existing Git history.

## Recovery

Use the exact tar member named by archive-manifest.json, extract into a temporary directory, compare SHA-256, then copy only the affected original path back. Preserve current uncommitted work. The preserved before-export and all required source/public files can rebuild and serve the approved portfolio.
