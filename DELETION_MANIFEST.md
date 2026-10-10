# Approved deletion results

The user explicitly approved D01, D02 and D03. These three paths have been removed and confirmed absent. No additional files or directories were deleted.

| ID | Approved path | Bytes removed | Reason |
| --- | --- | --- | --- |
| D01 | `modern-app/.next` | 262,802,913 | Generated development/production build files and caches; recreated by npm run dev/build. Stop servers first. Does not contain application source. |
| D02 | `modern-app/tsconfig.tsbuildinfo` | 125,562 | Ignored incremental TypeScript cache; recreated by npm run typecheck. |
| D03 | `RECONSTRUCTION.md` | 10,129 | Byte-identical to modern-app/RECONSTRUCTION.md; application README links to the retained app-local copy. Earlier chat links to the root copy will stop resolving. |

Total removed: **262,938,604 file bytes (250.8 MiB)**; 353 files across the three approved paths. Original audit sizes and final deletion results are preserved in `DELETION_MANIFEST.json`.

## Server and checkpoint

The development server was already stopped when checked. No project Next development processes were running, and port 3000 had no listener; no unrelated process was terminated. Git checkpoint `4fe252ddece6273845ca9a15be017e9a6bbb58fc` remains available.

## Preserved and verified

- All application source/configuration, `node_modules`, dependencies, public assets and `out` remain intact.
- The app-local `modern-app/RECONSTRUCTION.md` is retained; only the identical root copy was deleted.
- 17,725 protected files match the pre-deletion hashes.
- Existing export checks pass: seven routes, every public asset referenced and no remote runtime resources.
- Production tests pass with outbound internet denied: seven pages, 33 HTTP resources, audio byte ranges and themed 404.
- No development/build/typecheck command was run after deletion; `.next` and `tsconfig.tsbuildinfo` remain absent.

## Deferred; no further deletion authorized

`mahybe.com/`, `hts-cache/`, `index.html`, `backblue.gif`, and `fade.gif` remain intact. See `HTTRACK_REMOVAL_AUDIT.md` and `.json` for the separate H-series audit. Removal requires complete browser verification and new explicit approval. Browser discovery still reports no available connection.
