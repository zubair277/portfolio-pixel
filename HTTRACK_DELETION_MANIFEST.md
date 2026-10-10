# Final HTTrack deletion approval manifest

Status: **H01–H08 explicitly approved and completed. Exactly 47 approved files deleted.**

The completed H01–H08 approval covered only the exact 47 paths and hashes in [HTTRACK_REMOVAL_AUDIT.json](HTTRACK_REMOVAL_AUDIT.json), also listed in [HTTRACK_REMOVAL_AUDIT.md](HTTRACK_REMOVAL_AUDIT.md). It acknowledges the documented missing original assets and retained thumbnail/placeholder behavior.

| ID | Category | Files | Logical bytes |
| --- | --- | --- | --- |
| H01 | HTTrack launcher | 3 | 10,305 |
| H02 | HTTrack cache | 4 | 122,234 |
| H03 | Reference content HTML | 7 | 175,785 |
| H04 | Original build bundles | 3 | 669,754 |
| H05 | Failed logo downloads | 13 | 73,996 |
| H06 | Cloudflare artifacts | 2 | 5,955 |
| H07 | Reference icon/manifest | 2 | 735 |
| H08 | Original binary assets | 13 | 2,844,308 |

Total: **47 files, 3,903,072 bytes (3.72 MiB)**. All 14 required original asset/icon files have hash-identical retained public copies.

Retain the Git checkpoint `4fe252ddece6273845ca9a15be017e9a6bbb58fc`, `.git`, the entire modern application, installed dependencies, export, public assets, package manifests/lockfile, configuration, tests, README and provenance/reconstruction records. Browser evidence and audit/cleanup records remain retained. No Git history pruning, dependency deletion, cache deletion or document consolidation is included.

Exact manifest paths, hashes and public counterparts were rechecked immediately before individual file deletion. `.DS_Store` metadata is excluded, so blanket recursive mirror deletion is not authorized. All H01–H08 files are now removed; no additional files were deleted. Twelve empty directories were removed safely.

Post-deletion verification: 71 passing Chromium checks without the original download; seven routes at five widths; desktop/mobile interactions with external HTTP allowed and blocked; actual local audio decoding and rendered local PDF; zero application browser errors. See the audit for evidence and limits.

Deletion receipt and repeat-browser evidence: `verification-after-httrack/deletion-receipt.json` and `verification-after-httrack/results.json`. The excluded `mahybe.com/.DS_Store` remains unchanged.
