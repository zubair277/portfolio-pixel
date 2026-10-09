# Cleanup report

Status: audit complete; proposed deletions require user approval. No files have been deleted. Safe source improvements and validation are in progress; results will be appended before the approval request.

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

See `DELETION_MANIFEST.md` and `DELETION_MANIFEST.json` for exact paths, audit sizes, reasons and approval IDs. Proposed candidates: `.next/`, incremental TypeScript cache, root duplicate reconstruction report. These remain present pending approval. Original HTTrack files are deferred until full verification; they are not part of the current deletion request.

### Removed files

None. Permanent deletion has not been authorized.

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

Preserve routes, CSS geometry, breakpoints, image pixels, markup appearance and animation timings. Avoid a directory migration: the existing `app/components/lib` root layout is valid Next.js and moving it to `src` provides no benefit here. Planned changes: remove unused imports, enable TypeScript unused-symbol checks, isolate the non-interactive sprite from the client bundle, normalize route metadata, fix clear-filter scroll reset, add intrinsic screenshot dimensions, strengthen local-resource/network verification and document results.

## Build, test and offline results

Pending this audit's verification run. Earlier reconstruction checks are recorded in `RECONSTRUCTION.md`; they are not treated as current browser/offline evidence.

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

No lint script/config is currently configured. Preserve the existing package manager and versions. Dependency installation is not repeated by deleting installed files without approval.
