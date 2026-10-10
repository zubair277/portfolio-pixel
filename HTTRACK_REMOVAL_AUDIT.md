# Original HTTrack removal audit

Status: **H01–H08 explicitly approved and deleted. Exactly 47 approved files removed; no other files deleted.** All retained public counterparts, application contents, Git checkpoint/history and excluded metadata remain preserved. Post-deletion production/offline/browser verification passed. This audit preserves the original exact-path/hash manifest and earlier browser comparison evidence.


## Findings

The modern application is rooted at `modern-app/`. Its source, public assets, dependency manifests, build scripts, DOM tests and local production server do not load files from the reference mirror/cache/launcher. Reference-domain strings in social links and provenance documentation are not runtime filesystem dependencies.

The approved 47 working-tree files (3,903,072 bytes, 3.72 MiB) have been removed after explicit approval. All 14 required original binary/icon files have byte-identical retained public copies; the JSON audit records each counterpart and SHA-256.

| Completed ID | Category | Files | Bytes | Removal reason |
| --- | --- | --- | --- | --- |
| H01 | HTTrack launcher | 3 | 10,305 | Standalone launcher and its decoration images; the app entry point is modern-app/app/layout.tsx, not root index.html. |
| H02 | HTTrack cache | 4 | 122,234 | Downloader logs, listing and cached-response ZIP; no application command reads this cache. |
| H03 | Reference content HTML | 7 | 175,785 | Seven reference pages have modern React route counterparts; retain for side-by-side browser comparison until sign-off. |
| H04 | Original build bundles | 3 | 669,754 | Original JS/CSS bundles were used for analysis; production ships its own Next chunks and reconstructed CSS. |
| H05 | Failed logo downloads | 13 | 73,996 | Thirteen byte-identical not-found HTML responses, not images. Preserve until missing-logo differences are accepted. |
| H06 | Cloudflare artifacts | 2 | 5,955 | Downloaded email-protection page and decoder script; modern hire page already contains the local mailto address and no decoder/analytics import. |
| H07 | Reference icon/manifest | 2 | 735 | SVG has a byte-identical public copy; original manifest points to unavailable icons and is not linked by the modern app. |
| H08 | Original binary assets | 13 | 2,844,308 | Required images, audio, font and PDF have byte-identical modern-app/public copies. Remove only the original copies after browser verification; retain all public copies. |

## Exact file manifest

Paths are relative to the workspace. Every original file listed below has been deleted; retained-copy paths remain present. This historical exact manifest is preserved with original sizes/SHA-256 hashes and per-file deletion results in the matching JSON audit.

### H01 — HTTrack launcher

- `index.html`
- `backblue.gif`
- `fade.gif`

### H02 — HTTrack cache

- `hts-cache/doit.log`
- `hts-cache/new.lst`
- `hts-cache/new.txt`
- `hts-cache/new.zip`

### H03 — Reference content HTML

- `mahybe.com/hire.html`
- `mahybe.com/index.html`
- `mahybe.com/projects/bearly-fit.html`
- `mahybe.com/projects/daily-diamond.html`
- `mahybe.com/projects/sosa.html`
- `mahybe.com/projects.html`
- `mahybe.com/resume.html`

### H04 — Original build bundles

- `mahybe.com/assets/index-CdbuIsh3.js`
- `mahybe.com/assets/prerender-BRKl0wYy.js`
- `mahybe.com/assets/prerender-DyrM-d8v.css`

### H05 — Failed logo downloads

- `mahybe.com/_/assets/avask-B_VRjw1i.html`
- `mahybe.com/_/assets/bearly-D3EFOhRm.html`
- `mahybe.com/_/assets/cevo-DB60Y2t4.html`
- `mahybe.com/_/assets/civica-B9-G_DDu.html`
- `mahybe.com/_/assets/cureoscity-cEKlpbhC.html`
- `mahybe.com/_/assets/lrqa-xn_wVL4l.html`
- `mahybe.com/_/assets/mediacake-BuXqM_bk.html`
- `mahybe.com/_/assets/mrq-cph0YN7Q.html`
- `mahybe.com/_/assets/mythical-CEhuDxOj.html`
- `mahybe.com/_/assets/natwest-rooster-W8943k80.html`
- `mahybe.com/_/assets/pccw-Bp3-8JI4.html`
- `mahybe.com/_/assets/post-office-B9bDUIrT.html`
- `mahybe.com/_/assets/principality-BYKlehgt.html`

### H06 — Cloudflare artifacts

- `mahybe.com/cdn-cgi/l/email-protection.html`
- `mahybe.com/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js`

### H07 — Reference icon/manifest

- `mahybe.com/icon.svg` → retain `modern-app/public/icon.svg`
- `mahybe.com/webmanifest.json`

### H08 — Original binary assets

- `mahybe.com/assets/bearly-thumb-BE-iau_I.png` → retain `modern-app/public/assets/bearly-thumb-BE-iau_I.png`
- `mahybe.com/assets/dan-wood-C3hzXpZA.png` → retain `modern-app/public/assets/dan-wood-C3hzXpZA.png`
- `mahybe.com/assets/diamond-thumb-DIQJI4lW.png` → retain `modern-app/public/assets/diamond-thumb-DIQJI4lW.png`
- `mahybe.com/assets/future-ambition-6QsIs2zK.m4a` → retain `modern-app/public/assets/future-ambition-6QsIs2zK.m4a`
- `mahybe.com/assets/future-ambition-B2b881-9.ogg` → retain `modern-app/public/assets/future-ambition-B2b881-9.ogg`
- `mahybe.com/assets/george-smerin-_PLp0gho.png` → retain `modern-app/public/assets/george-smerin-_PLp0gho.png`
- `mahybe.com/assets/james-acres-Jlfu-b3d.png` → retain `modern-app/public/assets/james-acres-Jlfu-b3d.png`
- `mahybe.com/assets/james-pixel-CMny9f1A.png` → retain `modern-app/public/assets/james-pixel-CMny9f1A.png`
- `mahybe.com/assets/justin-reeves-CyJ4BEOR.png` → retain `modern-app/public/assets/justin-reeves-CyJ4BEOR.png`
- `mahybe.com/assets/mark-southworth-BJpp4jYW.png` → retain `modern-app/public/assets/mark-southworth-BJpp4jYW.png`
- `mahybe.com/assets/sosa-thumb-KiGgMOuz.png` → retain `modern-app/public/assets/sosa-thumb-KiGgMOuz.png`
- `mahybe.com/cv/james-mahy-cv.pdf` → retain `modern-app/public/cv/james-mahy-cv.pdf`
- `mahybe.com/fonts/C64-Pro-Mono.woff2` → retain `modern-app/public/fonts/C64-Pro-Mono.woff2`

## Completed browser verification

Standalone Playwright 1.56.1 with Chromium 153.0.8010.12 completed on 2026-10-10T05:42:13.092Z. Native Browser-tool discovery still has no connections; the explicitly requested standalone Chromium workflow succeeded. **71 automated browser checks passed**, including 35 route/viewport cases. Evidence: `modern-app/browser-results/final/results.json`, 70 modern/reference screenshots, 12 lightbox captures and four rendered PDF captures. Earlier diagnostic runs remain separately labelled and are not the final pass evidence.

- All seven routes rendered at 1440×900, 1024×900, 768×1024, 390×844 and 320×740. No horizontal document overflow; local fonts and all page images decoded. The original mirror was served read-only on a separate localhost port with clean route mapping; its HTML/JS/CSS were not changed.
- Visually compared CRT cabinet, screen, scanlines, typography, tabs, wrapping, cards, project headers, hire actions and résumé content. Desktop home, hire, projects and résumé captures match the reference pixel-for-pixel at 1440px; project detail top captures differ only slightly in the calculated scrollbar thumb. The captures are evidence for the downloaded snapshot, not a claim of equality with unavailable live assets.
- All four tabs, three cards and back links; all 15 résumé filters, multi-select and Clear; all 11 recommendation disclosures and all role highlights passed at desktop/mobile widths.
- All three lightboxes passed button/backdrop/Escape closure, Tab/Shift+Tab containment, focus restoration and image visibility. Desktop arrow/track/drag scrolling and PageDown passed; mobile document scrolling and hidden custom scrollbar passed.
- Hover/focus, availability/power indicators, reduced motion, actual startup typing and timed navigation loading passed. Recorded startup duration: 2442ms; loading observation: 1293ms (includes browser polling/fade). Local OGG audio decoded, advanced playback time and stopped/reset correctly in all four interaction contexts.
- Local CV PDF returned its complete PDF bytes and rendered in Chromium's built-in viewer at desktop/mobile widths, with external HTTP blocked as well as normally. Built-in `chrome://` / `chrome-extension://` resources belong to Chromium and require no original website or internet server.
- Zero application console errors, uncaught page errors, HTTP failures or unexpected failed requests in the final run. Essential application HTTP resources used localhost only. Next's intentionally cancelled speculative requests are logged separately; the deliberate external-blocking probe is an expected rejection.
- The full desktop/mobile interaction suite repeated with external HTTP(S) aborted by Playwright; a deliberate external fetch proved blocking. Independently, macOS sandbox-exec denied non-loopback outbound connections while seven pages, 33 resources, audio 206 and the themed 404 passed. Browser routing is distinct from that OS-level HTTP test; no claim that Chromium itself ran inside the macOS sandbox is made.

## Bugs corrected and remaining visual differences

Restored the reference's hire paragraph breaks/action gap, Bootstrap-equivalent résumé padding and inline disclosure gap, native button line heights, and original pixel-font music symbols. Added a conventional favicon redirect to the existing local SVG for the PDF viewer. Fixed a genuine mobile lightbox bug: long-page overlays previously placed images outside the viewport; mobile overlays now fit the viewport and lock background scroll, preserving closure/focus behavior and desktop appearance.

The 13 logo downloads are HTML not-found responses, so the supplied reference also shows blank logo frames. Neutral retained frames preserve their space. Three full-resolution project screenshots were not downloaded; lightboxes enlarge the supplied local thumbnails. Unavailable manifest icons and OG image remain omitted. Motion's 100/150ms overlay fades and keyboard/focus accessibility improvements remain documented differences. Mobile footer controls wrap differently from the mirror, and measured full-page heights are 7–62px shorter at 390/320px. These are remaining minor spacing differences, not missing-asset differences; route content, scrolling and controls passed. `browser-results/final/pixel-comparison.json` records every capture dimension and desktop pixel differences. These differences and omissions are included in the H approval scope; no replacement artwork or remote asset fetch was introduced.

## Verification already completed after D01–D03

- Existing `out` export verified without rebuilding: seven routes, every public asset referenced, no remote runtime resources or embeds.
- Production HTTP checked with macOS denying outbound internet: seven pages, 33 resources, audio 206 range and themed 404 pass. The test proved a non-loopback connection was denied by the OS.
- 17,725 protected files, including installed dependencies, application source, public assets, export and all reference/cache files, match the pre-deletion hashes.
- These are source/resource/HTTP checks, not rendered-browser or media-decoding evidence.

## Completed standalone cleanup

All 47 exact manifest files were rechecked for safe paths, sizes and SHA-256 immediately before deletion. All 14 required binary/icon originals matched their retained `modern-app/public` copies. The Git checkpoint `4fe252ddece6273845ca9a15be017e9a6bbb58fc` was confirmed accessible before and after deletion. Files were removed individually; no blanket recursive directory deletion occurred. Twelve empty directories were removed with `rmdir`, including `hts-cache`. `mahybe.com/` remains solely because it contains excluded `.DS_Store` metadata (6,148 bytes); root/app metadata files remain untouched.

Removed file content: **3,903,072 bytes (3.72 MiB)**. Recorded removed file allocations: **4,071,424 bytes (3.88 MiB)**. These measurements describe the removed working-tree files; preserved historical Git objects still contain the reference download. No history pruning was performed. Newly retained post-cleanup browser evidence increases total workspace usage independently of the recovered file allocation.

The full `modern-app`, `.git`, prior browser evidence and metadata were protected by a before/after snapshot: **18,722 file records unchanged**. No appearance, animation, interaction, source, configuration, dependency, asset, export or app-document changes were made. No build was run; the existing `.next` cache and `out` were retained, and no incremental TypeScript cache was generated.

## Post-deletion verification

- `npm run verify`: seven exported routes, 41 local resource/link references and every public asset pass; no remote runtime resources, CSS imports or embeds.
- `npm test`: filters, Clear/scroll reset, disclosures, lightbox/focus, route metadata and resource guards pass with network APIs disabled.
- `npm run test:offline`: macOS denies non-loopback outbound networking; seven production pages, 33 HTTP resources, audio 206 ranges and themed 404 pass.
- `npm run test:browser` without `--reference`: **71 Chromium checks pass** with the HTTrack files absent. All seven routes render at five widths; desktop/mobile controls, keyboard, scrolling, lightboxes, startup/loading animations, decoded audio and rendered PDF work with normal and external-HTTP-blocked contexts. Zero application browser errors or unexpected resource failures.
- No runtime or required filesystem dependency on deleted files remains. Historical provenance data, optional external navigation links and the optional `--reference` comparison mode are retained; that mode is not needed to develop, build, test or run the standalone application.

Post-cleanup evidence: `verification-after-httrack/results.json`, screenshots and `deletion-receipt.json`. Earlier side-by-side reference evidence remains in `modern-app/browser-results/final/`. Required source/config/dependencies/README/provenance and all audit records remain retained. Any future removal of metadata, caches, evidence, documents or Git history requires separate approval.
