# mahybe.com local reconstruction

Built in `modern-app/`. The original `mahybe.com/`, HTTrack cache, and root HTTrack index were not edited. Reference: the downloaded snapshot dated 9 October 2026, not the live website.

## Reference analysis

### Pages and content

| Reference | Local route | Content |
| --- | --- | --- |
| `index.html` | `/` | Availability chip, pixel portrait, introduction, 12 language bars, 11 expandable recommendations |
| `resume.html` | `/resume/` | 15 technology filters, 12 employment entries, expandable highlights, local PDF |
| `projects.html` | `/projects/` | Three project cards with 16-column pixel sprites and live/ended status |
| `projects/bearly-fit.html` | `/projects/bearly-fit/` | Blue banner, bear sprite, original description/features, screenshot |
| `projects/sosa.html` | `/projects/sosa/` | Speech sprite, original history, screenshot, seven project goals |
| `projects/daily-diamond.html` | `/projects/daily-diamond/` | Diamond sprite, original publication history, screenshot |
| `hire.html` | `/hire/` | Original hiring copy, decoded email address, LinkedIn and PDF buttons |

HTTrack's root `index.html` is its download launcher, not a portfolio page. `cdn-cgi/l/email-protection.html` and `_/assets/*.html` are Cloudflare/404 artifacts, not additional content pages. A themed local not-found page is included.

### Layout and visual system

- A viewport-height desktop CRT cabinet, maximum width 1280px, centered on a near-black radial background. Outer padding: `clamp(8px,2vw,26px)` vertically and `clamp(6px,2vw,20px)` horizontally.
- Beige case gradient `#cdc4ae → #bdb39c → #a89e88`, 22px corners, inset highlights and a deep drop shadow. Dark bezel `#2a2438`, 18px corners; lavender inner bezel, 14px corners; screen, 6px corners.
- C64 palette: screen `#40318d`, light border `#7b71d6`, dark border `#2b2170`, text `#cfc9f7`, secondary `#b3acef`, cyan `#aaffee`, yellow `#eeee77`, orange `#dd8855`, green `#aaff66`, white `#ffffff`.
- Local `C64-Pro-Mono.woff2`; unsmoothed monospace text, pixel-rendered images, 8px cyan text glow. Fluid font steps range from 10–13px through 22–34px; body 14–18px, line height 1.75/1.85.
- Spacing scale 4, 8, 16, 24 and 48px. Scroller padding `clamp(20px,3vw,40px)` / `clamp(16px,3.5vw,56px)`. Intro portrait 104–160px; recommendation portraits 48–64px.
- Four equal-width program tabs, with per-page cyan/orange/yellow/green active accents. Footer shows reference program-dependent free-memory counts and five social links.
- Cyan skill bars on a `#3e24a4` section; orange-bordered recommendation panel; yellow-bordered cards; blue `#1d49c2` project headers.
- CRT scanlines every 4px with 6-second opacity flicker, radial glare, soft inset shadows, red 3.4-second power LED. Availability blink: 1.2 seconds. Music meter: 0.7-second alternate animation with 0.12-second offsets.

### Responsive behavior

- At 640px and below, tabs become two columns.
- Below 576px, the page uses document scrolling and auto height; the simulated scrollbar disappears. Above this threshold the content scrolls inside the fixed cabinet.
- Skill bars switch from stacked name/bar rows to three columns at 560px.
- Cards use auto-fit columns with a minimum of `min(420px,100%)`. Intro text wraps at a 300px flex basis. Project banners wrap in reverse order.
- Reference Bootstrap utility breakpoints: 576, 768, 992, 1200 and 1400px. Only responsive utilities relevant to these pages are reproduced; Tailwind provides spacing/flex utilities.
- `prefers-reduced-motion` suppresses effects and skips startup/loading animation.

### Interactions and animation

- Client-side Next navigation resets internal scroll, changes the tab and memory count, and focuses program output.
- Startup types two BASIC characters every 20ms, followed by a 700ms pause. Subsequent navigation shows 40 tape stripes for 700ms; stripe cycle 0.5 seconds, offset −0.035 seconds per stripe. Local Web Audio synthesizes the reference square-wave tape sound (760/2050Hz, 18ms steps, 230ms batches).
- Résumé filters support multiple selections using OR matching, reference aliases, toggling and clearing. Each role's details expand independently.
- Recommendations independently expand/collapse from a three-line clamp.
- Screenshot overlay supports backdrop close, button close, Escape, focus containment and trigger focus restoration.
- Custom scrollbar supports arrow nudges, track clicks, pointer dragging and content/viewport measurement.
- Music Play/Stop operates on the local looping OGG/M4A, with LED/meter feedback and a screen-reader status.
- Link and button hover/focus colors, card hover, skill hover and focus outlines follow the reference.

### Assets and external dependencies

Complete file inventory and SHA-256 hashes are in `modern-app/lib/reference-inventory.json`. Inspected the seven content HTML documents, stylesheet (including reset/utilities), both JavaScript bundles, SVG icon, manifest, PNG dimensions, font signature, audio containers, PDF signature, Cloudflare files, and all 13 failed logo downloads. Original bundles are analysis inputs only; they are not shipped.

- Present: nine downloaded PNGs (portrait, five recommendation portraits, three project thumbnails), two audio encodings, one WOFF2 font, one CV PDF, icon SVG and web manifest. Six additional recommendation portraits embedded as data URIs were extracted into PNGs.
- Missing: 13 company-logo PNGs. Their downloaded `_/assets/*.html` files are reference 404 responses. Local neutral white logo frames preserve the recorded geometry.
- Missing: `bearly-full-BPU7DjQ6.png`, `sosa-full-CI1x23s4.png`, `diamond-full-DQPLr5Zc.png`. Lightboxes use the available thumbnail, so enlargement has lower resolution.
- Missing: `og-default.jpg` referenced by social metadata. The reference manifest also names unavailable Android icons; the reconstruction uses the existing SVG favicon.
- Reference HTML loads Cloudflare Insights from `static.cloudflareinsights.com`; the hiring address uses Cloudflare email obfuscation. Both dependencies were removed, with the email decoded locally.
- JavaScript's active content uses bundled data. No application backend API was identified. Generic i18next/library documentation URLs are not active data endpoints. The Twitch live banner/player component exists in the bundle but is disabled in all downloaded pages; it is not activated here.
- Social links, project links and `mailto:` retain their reference destinations. They are optional outbound navigation, not runtime loading dependencies. Sending email or viewing those external sites naturally requires the visitor's own client/network.
- Assets are copied from the supplied reference for this requested local reconstruction. No new third-party assets were downloaded and no broader redistribution license is asserted.

## Reconstruction checklist

- [x] Inspect reference HTML, CSS, JS and asset inventory.
- [x] Identify routes, sections, shared components, breakpoints and interactions.
- [x] Document dimensions, palette, typography, effects and missing dependencies.
- [x] Create a separate Next.js App Router + TypeScript application.
- [x] Use Tailwind CSS, Motion for React and Lucide React.
- [x] Rebuild pages as React components and typed local data, without embedding or serving original HTML.
- [x] Preserve original copy, recommendation text, roles, technology aliases and pixel sprites.
- [x] Implement cabinet, tabs, status bar, scrollbar, music, boot/load effects, filters and lightbox.
- [x] Localize assets, fonts, audio and CV; remove analytics/CDN/email-decoding scripts.
- [x] Build a portable static export and dependency-free local production server.
- [x] Run TypeScript checks and production build.
- [x] Run automated DOM interaction checks.
- [x] Verify every exported route and referenced local asset.
- [x] Run the development server and check local HTTP responses.
- [x] Perform standalone Playwright/Chromium screenshot comparisons at five widths and desktop/mobile interactions with external HTTP blocked.

## Known differences and verification limits

The missing logos and full-resolution screenshots cannot be recreated exactly from the supplied download. The thumbnail content is preserved. The optional disabled live integration is omitted to keep essential functionality local. Loading/boot behavior and CSS timing are reconstructed from the JavaScript, and actual browser rendering, audio decoding, pointer dragging, hover/focus and responsive layout were verified using Chromium. Motion fades the loading/lightbox overlays over 100/150ms; the recorded reference toggles those overlays directly. The unavailable OG image and unused manifest icons are not referenced by the rebuilt pages. New clean routes replace HTTrack's `.html` links. Minor mobile footer wrapping and cumulative spacing remain different: full-page captures are 7–62px shorter at 390/320px; dimensions are recorded in `browser-results/final/pixel-comparison.json`.

The production export runs without internet after dependencies have been installed and the build completed. It must be served over local HTTP, rather than opened using `file://`, so Next navigation and module assets work.

## Final verification results

- `npm run typecheck`: passed.
- `npm test`: passed filters, OR semantics, clearing, independent disclosure, lightbox Escape, focus containment/restoration.
- `npm run build`: passed; seven content routes and the not-found page exported.
- `npm run verify`: passed local resource/link/font checks and remote-script/iframe exclusions.
- Development HTTP: all seven pages and representative font, image, audio and PDF returned 200.
- Production HTTP: all seven pages returned 200; audio range returned 206 with the expected 100 bytes; unknown route returned themed 404.
- Content comparison against downloaded HTML: every original heading, paragraph and recommendation text block appears in the corresponding exported page (121 blocks in total).
- Original download integrity: all 40 reference files match the SHA-256 inventory after implementation.
- Browser verification: 71 checks passed using Chromium 153.0.8010.12; all seven routes compared at 1440, 1024, 768, 390 and 320px. Desktop/mobile interaction runs passed with external HTTP blocked, including real audio playback, visible lightbox images and rendered local PDF. Final evidence is in `browser-results/final/`; workspace removal audit documents missing-asset differences.
- Browser QA fixes: reference paragraph/control spacing and pixel music symbols restored; local favicon redirect added; mobile lightbox confined to viewport with scroll lock and focus preservation.
- Original files remain intact; H01–H08 removal awaits explicit approval. Production rebuilt necessarily for these fixes; `.next` regenerated, root `tsconfig.tsbuildinfo` remains absent.

## BEST CLICKS extension

- [x] Static `/clicks` route; shared HOME / RESUME / PROJECTS / CLICKS / HIRE ME navigation and existing CRT shell.
- [x] BEST_CLICKS.EXE heading, required subtitle, themed empty state and responsive 3/2/1-column gallery using internal scrolling.
- [x] Typed local photograph metadata and public Cloudinary cloud-name configuration; URL generation with thumbnail/viewer transformations and automatic format/quality.
- [x] Lazy thumbnails, reserved frames, independent loading/failure placeholders and explicit offline notice.
- [x] Reusable retro dialog: fullscreen viewer, previous/next, keyboard navigation, Escape/backdrop/button closure, focus containment/restoration and background scroll lock.
- [x] Resource checks allow intentional Cloudinary image delivery only on `/clicks`; other external runtime resources remain rejected.

No real cloud name or photo IDs were supplied, so production remains empty. Populated-gallery verification uses controlled geometric image fixtures, not invented portfolio photos. Cloudinary photo delivery requires internet; no offline image caching is claimed. Configuration and maintenance instructions are in README.md. Existing local asset omissions recorded above are unchanged by this extension.

### Extension verification — 2026-10-10

TypeScript, existing DOM tests, production static build, export resource checks and OS-blocked offline HTTP checks passed. Chromium passed 76 route/regression checks and 20 populated-gallery fixture checks with no unexpected browser errors. All eight routes were checked at 1440, 1024, 768, 390 and 320px. Gallery fixtures also exercised server rendering and hydration, including images that complete or fail before hydration. Existing audio decoding, local PDF rendering, boot/loading animations, project viewers, filters, disclosures and scrolling passed with external HTTP allowed and blocked.

Evidence: `browser-results/clicks/results.json` and `browser-results/gallery/results.json`, with corresponding screenshots. Earlier browser/deletion evidence remains retained. No new dependencies, existing asset deletions or framework changes were needed. Live Cloudinary delivery remains unverified until real public IDs and a cloud name are configured.
