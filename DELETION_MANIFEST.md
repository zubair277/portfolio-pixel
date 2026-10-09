# Proposed deletion manifest

No deletion has been approved or performed. All paths are relative to this workspace.

| ID | Path | Audit size | Reason |
| --- | --- | --- | --- |
| D01 | `modern-app/.next` | 239,999,238 bytes | Generated development/production build files and caches; recreated by npm run dev/build. Stop servers first. Does not contain application source. |
| D02 | `modern-app/tsconfig.tsbuildinfo` | 124,387 bytes | Ignored incremental TypeScript cache; recreated by npm run typecheck. |
| D03 | `RECONSTRUCTION.md` | 10,129 bytes | Byte-identical to modern-app/RECONSTRUCTION.md; application README links to the retained app-local copy. Earlier chat links to the root copy will stop resolving. |

Deletion safeguards: approval must identify candidate IDs; stop local servers before D01; retain the Git checkpoint and required sources/dependencies. Builds regenerate caches, so D01/D02 need removal after final validation, not before it.

## Deferred; not included in the approval request

`mahybe.com/`, `hts-cache/`, `index.html`, `backblue.gif`, and `fade.gif` are unused by the modern application, but remain the reference/archive. Keep them until complete browser-based verification. Thirteen identical 404 HTML responses are evidence of missing logos, not unused production images.

## Retain

All `modern-app/public` assets are referenced directly or through local data/CSS. Retain both audio encodings for browser compatibility. Retain `node_modules` for offline builds and `out` as the tested offline distribution. Retain package manifests, lockfile, source, tests, formatting/build configurations, AGENTS instructions, provenance inventory and app-local reconstruction report. No secret or user-data files are proposed for deletion.
