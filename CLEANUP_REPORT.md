# Cleanup report

Status: approved D01–D03 cleanup complete. Only those three paths were removed. The existing standalone production export remains functional; original HTTrack files are retained pending complete browser verification and separate approval.

## Application root and original structure

The actual application root is `modern-app/`. It is Next.js App Router with TypeScript, React, Tailwind CSS, Motion for React, Lucide React and npm (`package-lock.json`). Webpack is used for build/dev. `output: "export"` creates `modern-app/out/`; the local Node standard-library HTTP server serves production.

```text
mahybe-clone/
  index.html, backblue.gif, fade.gif    HTTrack download launcher
  hts-cache/                           Four HTTrack cache/log/archive files
  mahybe.com/                          40 original reference files
  RECONSTRUCTION.md                    Duplicate of app-local report
  modern-app/
    app/                              Seven routes, layout, 404, CSS
    components/                       Shared shell, boot/audio, content UI
    lib/                              Content and reference inventory JSON
    public/                           20 required local files
    scripts/                          Static server and tests
    README.md, RECONSTRUCTION.md, AGENTS.md
    package.json, package-lock.json, tsconfig.json
    next.config.ts, postcss.config.mjs, next-env.d.ts, .gitignore
    node_modules/                     Installed offline build dependencies
    .next/, tsconfig.tsbuildinfo       Regenerable build/typecheck caches
    out/                              Offline production distribution
```

No additional application roots or environment files were found inside this workspace. The enclosing Desktop directory has its own Git repository; this task will use a separate checkpoint confined to this project, without altering unrelated staged files.

## Audit and deletion manifest

Read source, scripts, configurations, package/lock metadata, reference HTML/CSS/JS and asset inventory. Examined import consumers, JSON-driven asset paths, CSS URLs, rendered routes and binary duplicates. Of the 96 non-generated files initially present, 40 belong to the reference mirror. Sixteen duplicate groups were identified: one documentation pair, 14 required asset/reference-copy pairs, and the 13 identical reference 404 responses.

See `DELETION_MANIFEST.md` and `DELETION_MANIFEST.json` for exact paths, audit sizes, reasons and approval IDs. D01 (`.next/`), D02 (incremental TypeScript cache) and D03 (root duplicate reconstruction report) were explicitly approved in the follow-up and have now been removed. Original HTTrack files are deferred; no additional deletion is approved.

### Removed files

| ID | Removed path | File bytes removed | Confirmed absent |
| --- | --- | --- | --- |
| D01 | `modern-app/.next` | 262,802,913 | Yes |
| D02 | `modern-app/tsconfig.tsbuildinfo` | 125,562 | Yes |
| D03 | `RECONSTRUCTION.md` | 10,129 | Yes |

Total removed: **262,938,604 file bytes (250.8 MiB)**, comprising 353 files. The app-local reconstruction report remains intact.

### Removed dependencies

None. All five runtime and ten development dependencies have a direct source, configuration, formatting, test or type-check consumer. No unreferenced public asset was found. Both audio formats remain necessary for browser compatibility. Transitive dependencies are maintained by the existing lockfile rather than manually pruned.

## External runtime dependencies

The modern application already serves fonts, PNGs, SVG, styles, music, PDF and page data locally. It has no remote data fetch, backend API, remote font import, CDN script, analytics or iframe. The reference mirror contains Cloudflare Insights and email-obfuscation code, but it is neither imported nor served by the application. The email address is already a plain `mailto:` link.

Remaining `mahybe.com` strings occur in archive/provenance documentation or legitimate outbound Bluesky/Substack links. Those are retained. Registry/funding URLs in `package-lock.json` are install-time metadata, not page runtime dependencies. No missing private backend service was identified.

## Retained and investigation-needed files

- Retain `app`, `components`, `lib`, `scripts`, `public` and all build/type/package configuration.
- Retain all 20 public assets; every file is referenced, including six extracted inline recommendation portraits.
- Retain `node_modules` for offline development/rebuilds and `out` for offline production execution.
- Retain `AGENTS.md`, `next-env.d.ts` and provenance inventory; these are framework instructions, required typing or reference evidence.
- Keep `mahybe.com`, launcher assets and HTTrack cache until complete verification and separate approval. No cleanup outside the project is permitted.
- Missing original logos and full-resolution screenshots remain known reconstruction limitations. Keep local placeholders and thumbnails rather than introduce visual changes.
- No secret files were read or proposed for deletion.

## Non-destructive improvement scope

Preserve routes, CSS geometry, breakpoints, image pixels, markup appearance and animation timings. Avoid a directory migration: the existing `app/components/lib` root layout is valid Next.js and moving it to `src` provides no benefit here. Completed changes:

- Removed two unused imports (`Link` and the unnecessary default `React` test import) and enabled `noUnusedLocals` / `noUnusedParameters`.
- Extracted `Sprite.tsx` as a server component. Sprite DOM/colors/spacing are unchanged; no client hydration is needed for the pixel cells.
- Centralized typed content aliases and normalized program metadata. `/resume/` and `/hire/` now retain correct free-memory counts (21503 and 35839), and loading labels work on trailing-slash routes.
- Clearing technology filters now resets the internal scroller, matching filter toggles and reference behavior.
- Added PNG intrinsic width/height to lazy-loaded screenshots, preserving existing CSS dimensions and source pixels while reducing layout shifts.
- Expanded resource auditing to remote images, audio, styles, source sets, CSS imports and protocol-relative URLs while preserving outbound navigation.
- Added repeatable local HTTP and macOS OS-enforced offline tests. The static server now reports its actual ephemeral port for isolated tests.
- Disabled Next development/build telemetry. No application analytics or remote runtime dependencies were present to remove.
- Corrected the documented Node support range to match installed jsdom requirements; package/lock engine metadata now agrees. All dependency versions and resolved packages are unchanged.

Git checkpoint: `4fe252ddece6273845ca9a15be017e9a6bbb58fc` (project-local repository). No parent repository changes were made.

## Pre-deletion build, test and offline results

| Check | Result |
| --- | --- |
| `npm ls --depth=0` | All 15 direct dependencies installed; no unmet dependencies |
| `npm run typecheck` | Pass, including unused-symbol checks |
| `npm test` | Pass: disclosures/filtering, clear scroll reset, lightbox/focus, trailing-slash metadata and remote-resource rejection; network APIs disabled |
| `npm run build` | Pass: seven content routes plus themed not-found export |
| `npm run verify` | Pass: 41 local resources/navigation paths, all 20 public files referenced, no automatic remote resources or embeds |
| Development HTTP | Pass: all seven routes, including normalized memory counters |
| `npm run test:offline` | Pass: OS rejected outbound non-loopback TCP with EPERM/EACCES; seven production pages and 33 HTTP resources, audio 206 range and themed 404 |
| Baseline integrity | CSS, boot/load audio timings, PNG/font/audio/PDF assets and all original reference/HTTrack files unchanged |
| Browser screenshots/network panel/offline interaction | Not performed: browser discovery returned no connections |
| Lint | Not configured; no lint tool/dependency introduced |

The offline test runs production HTTP checks in a macOS sandbox denying `network-outbound` except `localhost:*`. Before testing the website, it asserts that a non-loopback connection is denied; a timeout or ordinary connection error is not accepted as proof. This verifies local server/resource availability with internet blocked. It does **not** prove client JavaScript navigation, visual responsiveness, media decoding or every browser interaction under offline conditions. DOM interactions are tested separately with network APIs blocked. Complete browser offline functionality is therefore not claimed.

Dependencies were inspected and reused. No `npm ci` reinstall was performed during the approval-pending phase because it would replace/delete installed dependency files unnecessarily. The existing lockfile and package versions remain intact.

## Remaining limitations

Browser screenshots, desktop/mobile rendered layout, real pointer dragging, media decoding and network-panel/offline-browser testing depend on an available browser. These must be reported as unavailable if the session has no browser connection. Source/DOM/HTTP checks alone cannot prove every browser interaction works offline.

## Run commands

```sh
cd modern-app
npm ci
npm run dev
# http://127.0.0.1:3000
```

Production after the initial install:

```sh
cd modern-app
npm run typecheck
npm test
npm run build
npm run verify
npm start
# http://127.0.0.1:3000
```

Additional repeatable runtime checks:

```sh
cd modern-app
npm run test:local
npm run test:offline # macOS only; blocks internet, permits localhost
```

Use Node.js 26+ (tested), or supported Node 22.22.2+ / 24.15+. `npm ci` is the installation command for a new checkout and needs network initially unless npm's cache is populated. It was not needed for this verification.

## Current structure after approved deletion

The modern application remains in `modern-app/` with all `app`, `components`, `lib`, `public`, `scripts`, package/lock/config files, instructions, README and reconstruction report. `node_modules/` and `out/` are retained. `.next/`, `tsconfig.tsbuildinfo` and the root duplicate `RECONSTRUCTION.md` are absent. Root cleanup/deletion reports and the separate `HTTRACK_REMOVAL_AUDIT.md` / `.json` remain review records. Workspace `.git/` retains the checkpoint. All original HTTrack top-level paths remain temporarily.

## Post-deletion verification

- Confirmed no project development server was running before removing `.next`; the previous server was already stopped. Port 3000 had no listener. No unrelated process was terminated.
- `npm run verify`: pass — seven exported routes, 41 local resources/navigation paths, every public asset used, no remote runtime resources or embeds.
- `npm run test:offline`: pass — macOS denied a non-loopback connection with EPERM/EACCES; the existing export served all seven pages and 33 HTTP resources, audio 206 byte ranges and themed 404 with outbound internet blocked.
- All 17,725 protected files match the pre-deletion hashes, including application source, config, dependencies, public assets, `out` and original HTTrack files.
- Git checkpoint `4fe252ddece6273845ca9a15be017e9a6bbb58fc` still resolves to a commit.
- No dependency reinstall, development server, build or TypeScript run was performed after deletion. Neither `.next` nor `tsconfig.tsbuildinfo` was regenerated. Production checks used the existing `out` export and ephemeral Node server only.
- Browser discovery returns no available connections. Rendered-browser responsiveness, interactive offline navigation and actual media decoding remain unverified; the tests above do not claim that coverage.

## Remaining disk usage

Measured with `du -sk` after deletion (allocated disk usage, rounded below). Parent rows include their child rows; do not add them together. The removed-file totals above are logical file bytes.

| Retained path | Disk usage |
| --- | --- |
| `.` (workspace total) | 492.15 MiB |
| `modern-app` | 484.93 MiB |
| `modern-app/node_modules` | 476.39 MiB |
| `modern-app/out` | 5.46 MiB |
| `modern-app/public` | 2.77 MiB |
| `.git` | 3.27 MiB |
| `mahybe.com` | 3.74 MiB |
| `hts-cache` | 0.15 MiB |

Most remaining space is the explicitly retained installed dependency tree. The safety checkpoint stores historical original reference files, so future removal of the HTTrack working tree will not remove them from Git history.

## Separate HTTrack audit and next gate

`HTTRACK_REMOVAL_AUDIT.md` and `.json` enumerate **47 original files (3,903,072 bytes; 3.72 MiB)** across eight future H-series groups. All 14 required binary/icon originals have verified byte-identical copies under `modern-app/public`. The modern application has no runtime filesystem dependency on the mirror, cache or launcher. The existing export remains independently functional.

At the D01–D03 checkpoint, every H group was deferred pending browser checks. Those checks are now completed as documented below; separate explicit H approval is still required. The exact H-file manifest controls removal; newly observed metadata is excluded from blanket directory removal. No reference, Git-history, audit-document or other deletion is authorized now.


## Final browser verification follow-up

Standalone Playwright/Chromium completed 71 passing checks and 35 modern/reference route-width comparisons. The final export passed decoded audio, rendered PDF, navigation, disclosures, filters, visible lightboxes, keyboard/scroll controls and external-HTTP-blocked desktop/mobile interactions, with zero application browser errors. The separate OS-level offline HTTP check also passed on this rebuilt export. See `HTTRACK_REMOVAL_AUDIT.md` and `HTTRACK_DELETION_MANIFEST.md`; H01–H08 are ready for explicit approval and remain unapproved/intact. All 47 audited originals and 14 retained asset counterparts were rechecked by SHA-256. The Git checkpoint remains present.

Necessary browser-found fixes restored reference spacing and repaired offscreen mobile lightbox images. Production was rebuilt for those source changes, regenerating `.next`; it is retained and has not been deleted again. `modern-app/tsconfig.tsbuildinfo` and root `RECONSTRUCTION.md` remain absent. Playwright was added as a development dependency with a repeatable browser script and instructions; runtime hosting still uses only local export assets and Node. Final and earlier diagnostic screenshots/reports are retained in ignored `modern-app/browser-results/`. No additional deletion was performed. Original/reference metadata `.DS_Store` files are outside the H manifest and remain retained.

Current allocated disk usage (parent rows include children; browser evidence and the necessary build cache explain the increase from the earlier cleanup checkpoint):

| Path | Allocated usage |
| --- | --- |
| `.` | 696.11 MiB |
| `modern-app` | 688.88 MiB |
| `modern-app/node_modules` | 488.96 MiB |
| `modern-app/out` | 5.51 MiB |
| `modern-app/public` | 2.77 MiB |
| `modern-app/.next` | 127.60 MiB |
| `modern-app/browser-results` | 63.69 MiB |
| `.git` | 3.27 MiB |
| `mahybe.com` | 3.75 MiB |
| `hts-cache` | 0.12 MiB |


## Final approved H01–H08 cleanup — completed

The user explicitly approved all eight H groups. Before deletion, all **47 exact paths, sizes and SHA-256 hashes** were verified against `HTTRACK_REMOVAL_AUDIT.json`, all **14 public counterparts** were confirmed identical, and Git checkpoint `4fe252ddece6273845ca9a15be017e9a6bbb58fc` was confirmed accessible. Deleted exactly those 47 files individually, then removed **12 empty directories** using `rmdir`; no recursive deletion occurred. All approved paths are absent. `hts-cache` is gone. `mahybe.com` contains only its excluded `.DS_Store` (6,148 bytes), which remains unchanged; root/app metadata also remains untouched.

Working-tree file content removed: **3,903,072 bytes (3.72 MiB)**; removed file allocations recorded via `st_blocks`: **4,071,424 bytes (3.88 MiB)**. Git history still retains the original download, as required. No Git pruning, additional file/dependency deletion, rebuild or website change occurred. The existing build cache, installed dependencies, export and all source/assets/config/tests/docs remain intact. New post-deletion browser captures were written outside `modern-app` to preserve every existing application file and earlier evidence.

Verification after deletion: `npm run verify` passes seven routes, 41 local references and all public assets; `npm test` passes; `npm run test:offline` proves outbound non-loopback denial and passes seven pages, 33 resources, 206 audio and themed 404; standalone Chromium passes **71 browser checks**, including all seven routes at five widths and desktop/mobile interaction runs with external HTTP blocked, real audio decoding and local PDF rendering. Zero application browser errors. No essential runtime/required filesystem dependency on the deleted mirror/cache/launcher remains; optional reference-comparison input and historical provenance are not application requirements.

A full protected snapshot confirms **18,722 file records unchanged** across `modern-app`, `.git` and excluded metadata. The Git checkpoint remains accessible after tests. Existing app reconstruction documentation and earlier audit sections are retained historical records; this section and the updated H audit/manifest record the current completed cleanup state.

Evidence: `verification-after-httrack/deletion-receipt.json`, `verification-after-httrack/results.json` and post-cleanup screenshots. All previous browser evidence remains in `modern-app/browser-results/`. No application source, styling, behavior, dependency, configuration or documentation was modified in this cleanup.

Allocated disk usage after deletion and repeat-browser verification (parent rows include children; added browser evidence is separate from recovered file space):

| Retained path | Allocated usage |
| --- | --- |
| `.` | 706.84 MiB |
| `modern-app` | 688.83 MiB |
| `modern-app/node_modules` | 488.97 MiB |
| `modern-app/out` | 5.45 MiB |
| `modern-app/public` | 2.77 MiB |
| `modern-app/.next` | 127.60 MiB |
| `modern-app/browser-results` | 63.69 MiB |
| `verification-after-httrack` | 14.67 MiB |
| `.git` | 3.27 MiB |
| `mahybe.com` | 0.01 MiB |

Final structure:

```text
modern-app/
  app/                    Next.js routes and styling
  components/             Reusable React UI and animations
  lib/                    Local content, metadata and provenance
  public/                 Local images, font, audio, icon and CV
  scripts/                Local server and verification tests
  node_modules/           Retained installed dependencies
  out/                    Verified standalone production export
  .next/                  Retained existing build cache
  browser-results/        Preserved prior visual/browser evidence
  package.json, lockfile, configuration, README, RECONSTRUCTION.md
.git/                     Preserved checkpoint and history
verification-after-httrack/  Post-cleanup verification evidence/receipt
mahybe.com/.DS_Store       Excluded metadata only
*.md / audit JSON         Preserved audit and cleanup records
.DS_Store                 Excluded workspace metadata
```

Launch the retained export with `cd modern-app` followed by `npm start`, then open `http://127.0.0.1:3000`. Future removal of caches, metadata, evidence, audit documents or Git history is outside this approval.
