# Sayed Zubair content replacement checklist

Source: https://www.sayedzubair.com/ (retrieved 2026-10-10). Raw visible content, project descriptions, links and source response hash are recorded in `personalization-evidence/source-content.json`.

## Historical evidence archive — 2026-10-17

Historical reconstruction documents, browser screenshots/results, comparison reports and `retained-reference-assets/` cited below are preserved in the external [archive index](../../mahybe-cleanup-archive-20261017/ARCHIVE_INDEX.md). Their paths below identify the original records; the archive manifest maps every original path to its archived member and SHA-256 hash. Fresh verification is recorded in [CLEANUP_RESULTS.md](../CLEANUP_RESULTS.md). The active `browser-results/personalization-baseline-export/`, `personalization-evidence/ui-baseline.json`, `source-content.json` and `retained-assets.json` remain in the repository. Visual tests may regenerate comparison outputs at their original paths. All content policies and branding requirements below remain current.

## Before changes

- [x] Git checkpoint: `9a74e2db7efce3ac18483042f4da4e5406eac4c4`.
- [x] Capture every existing route at 1440, 1024, 768, 390 and 320px: `browser-results/personalization-before/`.
- [x] Record component structure, stylesheet hash and responsive media queries in `personalization-evidence/ui-baseline.json`.
- [x] Audit home biography, years/skills claims, testimonials, résumé roles/filters/CV, project data/images, hire actions, socials, casing/boot identity, favicon and metadata.

## Content replacement

- [x] Name, title, location and verified biography.
- [x] Verified skills; no invented years or proficiency levels.
- [x] Remove original testimonials and employment/education claims; explicitly mark missing details.
- [x] Six verified projects using the current card/detail/screenshot templates and local illustrations.
- [x] Verified email, GitHub, LinkedIn, X and website links; disabled pending CV control until a real CV is supplied.
- [x] Metadata, canonical URLs, Person structured data and sitemap.
- [x] Neutral same-size avatar; favicon identity only, preserving its visual geometry/colors.
- [x] Keep CLICKS implementation/configuration and all styles unchanged.
- [x] Retain unused original assets outside the public serving directory; record hashes and moves without deleting files.
- [x] Typecheck, DOM/build/export/offline/browser tests and visual comparison.

## Verified gaps and source discrepancy

The public portfolio supplies no employer history, employment dates, education, testimonials, availability date, CV PDF, project repository/demo links or product screenshots. Its six project images are illustrations, not screenshots. Résumé entries can present the verified technical profile and explicitly labelled project experience; they must not imply employment at those projects.

The source explicitly describes **DeblurAI as a restaurant rewards mobile application**, despite the name suggesting something else. Preserve that published description and React Native / Node.js / Express.js / AWS technologies; ask for clarification rather than substituting an invented AI deblurring product.

No personal avatar is provided. Use a neutral terminal placeholder with the existing 160×160 dimensions. Skill bars indicate inclusion in the verified skill list, not years, proficiency or comparative expertise. Recommendations show an explicit pending-data message, not invented quotes.

## Completed content migration

The home introduction, skills, recommendations placeholder, résumé data, project catalogue/detail content, contact actions, footer links, casing/boot identity and favicon now use Sayed Zubair's verified identity. No styling was changed. The casing now reads exactly **zubair 37**, as requested in the final branding correction. Its existing pixel font, colors, casing dimensions and music-control styling are preserved. Favicon geometry/colors are unchanged; its original owner’s J was replaced by Z.

| Project                | Verified technologies                                     | Image used                |
| ---------------------- | --------------------------------------------------------- | ------------------------- |
| NotifyIQ               | React, Node.js, PostgreSQL, WebSocket, Tailwind CSS       | Local source illustration |
| Lost & Found           | HTML, CSS, JavaScript, Firebase, Google Maps API          | Local source illustration |
| Career Path Visualizer | Angular 17, TypeScript, NestJS, MySQL, NgRx, Tailwind CSS | Local source illustration |
| Solar CRM Hub          | React, Node.js, MySQL, Cloudinary, Leaflet                | Local source illustration |
| AITD                   | React.js, Node.js, MySQL, Cloudinary                      | Local source illustration |
| DeblurAI               | React Native, Node.js, Express.js, AWS                    | Local source illustration |

Project descriptions and technologies are taken from the source, not extrapolated into achievements. Status labels say **Project** because live/release status is not published. Pixel sprites retain the existing 16×16 component and palette; pixels are derived from the supplied project illustrations. No original project branding or screenshots are attributed to Sayed Zubair. Old project URLs now return the themed 404 rather than showing the original owner's work.

The résumé keeps the existing filter, row, technology-chip and disclosure components. Its entries are the verified technical profile plus six explicitly labelled projects. The pending work/education/CV notes distinguish these from employment history. The recommendations area retains its existing component and More/Less interaction with an explicit pending-data message. Its shorter list and the new project's count naturally change content height, not layout rules.

Verified contacts: `sayedzubair0304004@gmail.com`, https://github.com/zubair277, https://www.linkedin.com/in/sayed-zubair/, https://x.com/zubaiir07 and https://www.sayedzubair.com/. The five footer link positions use GitHub / LinkedIn / X / Website / Email. Existing Hire Me action classes are unchanged; the CV control is disabled without a destination until the real PDF is supplied. No contact backend or new form was introduced.

## Files modified or added

- Content/profile: `lib/content.json`, `lib/content.ts`, `lib/profile.ts`, `lib/programs.ts`.
- Existing page files: `app/page.tsx`, `app/resume/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/hire/page.tsx`, `app/clicks/page.tsx` (metadata only), `app/layout.tsx`.
- Metadata: new `app/sitemap.ts`; `public/icon.svg` identity glyph/label only.
- Existing components: `components/Computer.tsx` casing label only; `components/Boot.tsx` startup brand only; `components/Content.tsx` filter content, disabled CV placeholder wording/semantics and obsolete original-owner conditional.
- Assets: six verified local PNG illustrations and neutral SVG under `public/assets/sayed/`; 16 unused original assets moved intact to `retained-reference-assets/`, listed individually in `personalization-evidence/retained-assets.json`.
- Checks: route/content expectations in `scripts/local-resources.mjs`, `verify-local.mjs`, `test-local.mjs`, `test-interactions.tsx`, `test-browser.mjs`; XML MIME type in `serve.mjs`; new `test-personalization-content.mjs` and `test-personalization-visual.mjs`.
- Documentation/evidence: `README.md`, `RECONSTRUCTION.md`, this report and `personalization-evidence/`.

`app/globals.css`, `next.config.ts`, the photography gallery/dialog/configuration, dependencies and package manifests are unchanged. No framework migration or new dependencies were needed. No original asset bytes were deleted; moved originals and prior Git checkpoints remain retained.

## Verification results — 2026-10-10

- TypeScript, existing DOM interaction tests and production static build: passed.
- Static export: 11 application routes plus `sitemap.xml`; every active public asset referenced; no unexpected external runtime resources.
- Content check: all 11 routes contain Sayed Zubair metadata, correct canonical/Open Graph URLs and Person structured data. Sitemap has 11 matching URLs. Original-owner content, CV and project routes are absent from the current export.
- Offline HTTP: OS denied non-loopback networking; 11 pages, 26 HTTP resources, audio ranges and themed 404 passed. Cloudinary photos intentionally require internet.
- Chromium: **91/91** route/interaction checks passed at 1440, 1024, 768, 390 and 320px, with desktop/mobile external HTTP allowed and blocked. All six project cards and viewers, résumé filters/multi-select/clear, disclosures, navigation, custom scrolling, keyboard/focus, actual local audio decoding, startup/loading timing, contact links and original-CV 404 passed. The CV controls were subsequently disabled per the user’s follow-up, with repeat interaction evidence recorded below. No unexpected browser errors.
- Photography: **20/20** controlled-fixture checks passed, including server rendering/hydration, responsive grids, lazy loading, keyboard/mouse viewer controls, focus, failures and offline messaging. Real Cloudinary delivery remains awaiting user configuration.
- Visual preservation: **40/40** before/after route/width comparisons passed. CSS, gallery and Next-config hashes are identical. Shell component structure, computed colors/font/padding/borders/shadows, horizontal frame geometry and desktop viewport frame geometry match the baseline. Mobile auto-height and wrapping naturally reflect new content lengths/counts. This is not a claim that different text/images yield identical screenshot pixels.

Evidence: `browser-results/personalization-before/`, `browser-results/personalization-after/results.json`, `browser-results/personalization-gallery/results.json`, `personalization-evidence/ui-baseline.json`, `personalization-evidence/visual-comparison.json`, `personalization-evidence/retained-assets.json` and the Git checkpoint above. The comparison excludes Chromium's inconsistent resolved flex auto-margin values while comparing actual box edges and the unchanged authored CSS.

## Information still needed from you

Provide employment/employer history and dates, education, a verified CV PDF, real testimonials, your own avatar, project demo/repository links and product screenshots when available. Please also confirm whether DeblurAI's published restaurant rewards description is correct. Until then, the UI displays transparent pending states and verified project illustrations rather than invented information. No availability date or seniority/years claim is assumed.

## Confirmed missing-content policy

The user confirmed that employment history, education, CV PDF, testimonials, personal avatar, project links and screenshots will be supplied later. No further clarification is required. Keep clearly labelled pending states within the approved components, use no invented experience/dates/qualifications/quotes/achievements, and keep the neutral avatar at the original dimensions. The project image areas retain their existing layout and verified source illustrations until actual screenshots are supplied. DeblurAI's source restaurant rewards description remains flagged for later confirmation.

Both CV controls are now disabled (`aria-disabled="true"`, no `href`) rather than requesting a document by email. They remain keyboard-focusable so their pending state can be discovered, but clicking or pressing Enter cannot navigate. Existing styling/classes are retained; the hire control’s **CV pending** label uses the same character count as **Request CV**. Unavailable demo/repository links remain unset and are not rendered as clickable destinations. No new disabled-state CSS or visual changes were added.

Repeat verification evidence is retained in `browser-results/personalization-disabled-cv/`, and the frame comparison is repeated in `personalization-evidence/visual-comparison.json`. The content/export guards now explicitly check that pending CV controls have no target. The list of information still needed above remains current.

Follow-up result: **36/36** desktop/mobile Chromium interaction checks passed with normal and blocked external HTTP, including disabled CV mouse/Enter behavior and résumé CV semantics. TypeScript, DOM tests, production build, content/export guards, offline production HTTP checks and all **40/40** visual comparisons passed again. No unexpected browser errors.

## Final casing branding correction

Changed only the casing text in `components/Computer.tsx` from **sayed 64** to **zubair 37**. Related content configuration required no change. Full name, SEO metadata, homepage content, projects and all other content remain unchanged. No CSS, font, color, layout-rule or music-control changes were needed.

Production build and TypeScript compilation passed. Chromium verified the exact rendered label at 1440, 1024, 768, 390 and 320px, with no overflow or overlap with the music/power controls. Before/after measurements confirm identical casing dimensions, font/color/letter-spacing values and music-control sizes. Local Play/Stop worked at every tested width. The content/metadata checks passed for all eleven routes. Screenshots are retained at `browser-results/casing-brand-{width}.png`.

## Homepage portrait supplied — 2026-10-17

The user supplied DSC_3080.jpg and approved the generated C64-style pixel portrait as the homepage avatar. `public/assets/sayed/avatar-pixel.png` replaces the homepage terminal placeholder at the existing 160×160 dimensions, with descriptive alt text. The neutral terminal asset remains used by the pending recommendation. CSS, component layout, branding and gallery configuration are unchanged. Earlier avatar-pending notes above describe the prior migration state. The approved visual fixture was refreshed for this intentional image change; the previous fixture is retained under `test-fixtures/approved-personalization/history/pre-avatar-20261017/`.

## Beach pixel portrait replacement — 2026-10-17

The user requested replacing the suit portrait with the generated beach/Rubik’s-cube pixel artwork. The existing avatar asset path now contains the beach image. Only the homepage image description and square cover-fit presentation were adjusted to preserve its existing responsive square frame. The global stylesheet, other content, gallery and casing branding remain unchanged. The preceding approved visual fixture is retained under `test-fixtures/approved-personalization/history/pre-beach-avatar-20261017/`.
