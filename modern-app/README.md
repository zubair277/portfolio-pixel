# Sayed Zubair — local C64 portfolio

A React reconstruction of the supplied HTTrack snapshot, using Next.js App Router, TypeScript, Tailwind CSS, Motion for React and Lucide React. The original HTTrack working files were removed after the approved audit; the application has no dependency on that download.

## Install and launch

Requires npm and Node.js 26+ (tested), or Node.js 22.22.2+ / 24.15+ as supported by the installed test tooling. From this workspace:

```sh
cd modern-app
npm ci
npm run dev
```

Open **http://127.0.0.1:3000**. If another process uses that port, Next prints its alternate port. Dependency installation needs internet initially; the portfolio uses local content and assets. Configured photography images intentionally load from Cloudinary.

## Production, offline

```sh
npm run build
npm start
```

Open **http://127.0.0.1:3000**. `npm start` serves the static `out/` export using only Node's standard library, including audio byte-range support. Set `PORT=8080 npm start` to choose a different port. You can also serve `out/` with any static HTTP server; directory index routing is required. `next start` is not used because this project is configured for static export.

After building, `out/` contains everything needed to run the portfolio offline, including the photography empty state. Configured Cloudinary photographs require internet; no offline image cache is implemented. It can be copied to another machine with a static HTTP server; Node dependencies are not needed to serve it. Optional outbound social/project links and email open their original destinations.

## Vercel deployment

Import `zubair277/portfolio-pixel` with the Vercel Root Directory left at the repository root (`.`). The root `vercel.json` installs the locked dependencies in `modern-app`, runs its production build, and publishes only `modern-app/out` with directory routing. It selects the Other framework preset because this deployment serves the existing static export.

Deploy the latest `main` commit after changing these settings. Do not set the Output Directory to the repository root or `.next`; neither contains the exported homepage. If an existing project uses a different Root Directory, change it to `.` so Vercel reads the root configuration. No application or visual changes are needed for this hosting setup.

## Checks

```sh
npm run typecheck
npm test # DOM interactions plus server/client route hydration regression
npm run build
npm run verify
npm run test:local
npm run test:offline # macOS: deny outbound internet; allow localhost
npx playwright install chromium # one-time browser installation
npm run test:browser
npm run test:gallery # real gallery component with controlled image fixtures
# Optional: only with a separately retained/restored reference mirror:
npm run test:browser -- --reference /path/to/mahybe.com
```

DOM tests cover technology filtering/clearing and scroll reset, disclosures, lightbox Escape/focus, route metadata, and remote-resource guards with network APIs disabled. Export verification checks all eleven routes and every public asset, including images, source sets, fonts, stylesheets, audio and icons.

`test:local` starts an ephemeral local production server and checks routes, required resources, audio ranges and the 404. `test:offline` runs that check under macOS sandbox-exec, proves non-loopback connections are denied, and tests with only localhost networking allowed. It does not exercise browser JavaScript, visual layout or actual media decoding. `test:browser` uses standalone Playwright with Chromium. It starts and stops an ephemeral local production server, checks eleven routes at 1440, 1024, 768, 390 and 320px, and exercises interactions on desktop/mobile with normal networking and external HTTP blocked. It checks actual audio decoding, startup/loading animations, verified contact links and disabled pending CV controls, hover/focus and browser errors. Chromium’s internal PDF extension resources are allowed; external HTTP is blocked. An intentional example.com fetch proves blocking. Next’s cancelled speculative prefetch requests are recorded separately from genuine failures. Screenshots and JSON evidence are written to ignored `browser-results/`. The optional reference comparison server reads the supplied mirror without modifying it; the default test has no dependency on HTTrack files.

Set `BROWSER_EXECUTABLE_PATH` to an existing Chromium/Chrome executable if using a locally installed browser, and optionally `BROWSER_RESULTS_DIR` to choose the evidence directory. Install the browser once before disconnecting the internet; the application itself does not require Playwright or a browser download to run. Historical removal audits and their original path mapping are preserved in the external [archive index](../../mahybe-cleanup-archive-20261017/ARCHIVE_INDEX.md). See the current [cleanup results](../CLEANUP_RESULTS.md) for verification after archiving.

## Structure

- `app/`: eleven pages plus the static sitemap, static project routing, metadata, not-found page and measured CRT styles.
- `components/Computer.tsx`: cabinet, program navigation, memory status, custom scrollbar and local music.
- `components/Boot.tsx`, `useLoadingSound.ts`: reference startup and synthesized tape effects.
- `components/Content.tsx`: résumé filters, expandable content and accessible screenshot overlay.
- `components/Sprite.tsx`: pure server-rendered pixel sprites, without client hydration.
- `components/PhotographyGallery.tsx`, `RetroDialog.tsx`: responsive photo grid, loading states and accessible multi-photo viewer.
- `lib/cloudinary.ts`, `lib/gallery.ts`: public cloud-name configuration, optimized image URLs and typed photo entries.
- `lib/programs.ts`: normalized route/program metadata and navigation.
- `lib/content.json`: verified Sayed Zubair content, skills, project data and illustration-derived pixel sprites.
- `public/`: local project illustrations, pixel portrait, recommendation placeholder, font, audio and personalized icon.
- `lib/profile.ts`: verified identity/contact information and page metadata helpers.
- `personalization-evidence/`: verified source content, active UI baseline and original asset hash mapping; the visual check generates a fresh comparison report here.
- Historical reference inventory and unused original-owner assets are preserved outside the repository in the [archive index](../../mahybe-cleanup-archive-20261017/ARCHIVE_INDEX.md).
- `scripts/`: production static server and repeatable checks.

Historical `RECONSTRUCTION.md`, reference analysis and verification records are preserved in the external [archive index](../../mahybe-cleanup-archive-20261017/ARCHIVE_INDEX.md). The source-specific CSS preserves the reference's dimensions while Tailwind supplies layout utilities. Webpack is used for consistent local builds in environments that restrict Turbopack worker ports. Reduced-motion preferences disable animation. Development/build scripts disable Next telemetry. Browser verification restored reference control spacing and fixed mobile lightbox image visibility; boot/audio timing and local asset content are preserved.

## BEST CLICKS / Cloudinary setup

The **CLICKS** tab opens `/clicks` inside the existing computer frame. It starts with a themed empty state because no account or photographs have been supplied.

1. Edit `lib/cloudinary.ts` and set `cloudinaryConfig.cloudName` to your Cloudinary **cloud name**. This is a public delivery identifier, not an API key. Do not put API secrets in application files.
2. Upload your photographs as publicly deliverable images to Cloudinary. Copy each image's public ID, including any folder prefix.
3. Edit the `photographs` array in `lib/gallery.ts`, for example:

```ts
export const photographs: readonly Photograph[] = [
  {
    id: "sunset-01", // unique within this gallery
    publicId: "photography/sunset", // replace with your uploaded public ID
    title: "Evening light",
    description: "A quiet evening by the sea.", // optional
    alt: "Orange sunset reflected in calm seawater",
    width: 2400, // original image width, positive pixels
    height: 1600, // original image height, positive pixels
    category: "Landscape", // optional
  },
];
```

Use the actual dimensions to preserve the viewer's aspect ratio. Public IDs are case sensitive; use the public ID rather than a full URL. Reorder array entries to change display order, remove an entry to remove a photograph, and edit `title`, `description`, `alt` or `category` directly. The example above is documentation only; it is not a shipped photo.

Run `npm run dev` to preview edits. Run `npm run build` again before serving or distributing `out/`; gallery configuration is compiled into the static export. No backend, database, environment secret or gallery SDK is required. Thumbnails use automatic format/quality and responsive delivery sizes; the viewer requests a larger contained variant. Only image delivery from `res.cloudinary.com` is allowed by resource checks, and only on `/clicks`.

The viewer supports previous/next buttons, Left/Right, Escape, backdrop closure, focus trapping/restoration and background scroll locking. Failed images show themed placeholders independently; an offline notice explains that remote photos need a connection. Existing local audio, PDF, pages and navigation remain available offline.

`npm run test:gallery` server-renders and hydrates the real gallery with **test-only** photo metadata and intercepts image delivery with deterministic geometric fixtures. It checks grid columns, internal scrolling, lazy loading, aspect ratios, keyboard/mouse controls, focus, loading/failure states (including image completion before hydration) and offline behavior at all five widths. Evidence goes to `browser-results/gallery/`. These fixtures do not configure production or prove delivery from your real Cloudinary account. Real photo delivery must be checked after entering your cloud name and public IDs. Historical route/interaction evidence from `browser-results/clicks/` is in the external [archive index](../../mahybe-cleanup-archive-20261017/ARCHIVE_INDEX.md).

## Personalization and missing content

The visible portfolio now belongs to Sayed Zubair, **Full Stack Developer & AI Enthusiast**, Goa, India. Content comes from https://www.sayedzubair.com/ and the user's supplied name/title/location. See [PERSONALIZATION.md](./PERSONALIZATION.md) for the complete checklist, source mapping, changes and verification results.

Edit `lib/profile.ts` for identity/contact/metadata, `lib/programs.ts` for footer social links and casing program names, and `lib/content.json` for technologies, recommendations, résumé entries and projects. The résumé currently presents a verified technical profile and clearly labelled project experience, with missing employer history and education flagged. No employment tenure or skill proficiency is invented. A pending recommendation message preserves the existing disclosure UI until real testimonials are provided.

No personal avatar, CV PDF, employer history, employment dates, education, testimonials, project demo/repository links or product screenshots were available from the source. The homepage now uses the user-supplied photo converted to a pixel portrait, displayed at the existing 160×160 size. The neutral terminal illustration remains the recommendation placeholder. Project lightboxes show the source's **illustrations**, labelled accordingly; no product screenshots are claimed. **DeblurAI** keeps the source's restaurant rewards app description pending clarification. The existing CV controls are disabled without a destination until the PDF is supplied; the original owner's PDF is not served. When you supply a CV, add it under `public/cv/` and add its local `href` to the existing anchors in `app/hire/page.tsx` and `components/Content.tsx`, remove `aria-disabled` and the pending title, and update their labels.

Unused original images and CV were initially retained under `retained-reference-assets/` and are now preserved byte-for-byte in the external [archive](../../mahybe-cleanup-archive-20261017/ARCHIVE_INDEX.md), together with historical reconstruction/HTTrack records. The archive manifest maps each original repository path to its tar member and SHA-256 hash. `personalization-evidence/retained-assets.json` preserves the earlier public-to-retained path mapping. These files are not runtime dependencies. Serve only `out/`, as `npm start` does.

Additional checks after building:

```sh
node scripts/test-personalization-content.mjs
# Compares the current build against the frozen approved personalized fixture:
node scripts/test-personalization-visual.mjs
```

The content check verifies all eleven routes, canonical/Open Graph/Person metadata and sitemap, and rejects original-owner public content/CV/project routes. The visual test compares all eleven current routes at five widths against the frozen approved **zubair 37** export in [test-fixtures/approved-personalization/](./test-fixtures/approved-personalization/README.md). It checks exact screenshots, casing text, structure, computed styles and all frame/music-control box coordinates, retaining the original <1px geometry tolerance. The fixture archive and every extracted file are SHA-256 verified. CSS, photo-gallery code/configuration and Next configuration must match the recorded protected hashes. The original-owner export at `browser-results/personalization-baseline-export/` and `personalization-evidence/ui-baseline.json` are retained unchanged for historical reference. They are separate from the approved personalized regression target. Test output goes to ignored `browser-results/personalization-after/` (or `BROWSER_RESULTS_DIR`). See the fixture README for provenance and the explicit-approval baseline update policy.

Unavailable demo and repository URLs remain unset, so no incorrect project destination is clickable. Pending CV controls retain their existing classes and focus appearance, announce `aria-disabled`, and have no `href`; mouse clicks and Enter do not navigate. Employment/education and testimonial placeholders remain within the existing components. Provide the missing content when ready; no additional information is required to run this version.

## Route hydration regression

`npm test` includes `npm run test:hydration`, which renders the real computer shell with a server `/hire/` context and hydrates it with client `/clicks/`, matching the reported failure. It requires zero recoverable hydration errors and checks subsequent navigation, active tabs, gallery sizing class, byte counts and zubair 37. The test failed with the original implementation and passes with the hydration-safe route snapshot. Server and initial hydration renders share a stable route state; React applies the current router path after hydration. This initial resolution does not trigger a false navigation loading animation. Browser and visual tests verify the resulting UI and startup behavior.

The installed Next.js dev generator includes unused route-handler imports in `.next/dev/types/validator.ts` for the generated sitemap. Restarting dev reproduces those diagnostics. `tsconfig.json` excludes only that generated dev validator from this project's strict unused-import checks. Application strictness and `noUnusedLocals`/`noUnusedParameters` stay enabled; generated dev route definitions remain included, and the production `.next/types/validator.ts` continues to validate page/layout contracts during production builds. No generated files are hand-edited.

The controlled gallery fixture removes the Next shell scripts to hydrate the gallery in isolation. It explicitly supplies the `/clicks` host class so its responsive scrolling assertions test the intended gallery environment. Real Computer hydration and route-class updates are covered separately by the hydration regression and full browser suite.

Hydration-fix verification (2026-10-17): normal in-place production build, TypeScript, DOM/hydration regressions, export/SEO guards, **55/55 visual**, **91/91 browser** and **20/20 gallery** checks passed. Live development-server direct loads, reloads and client/back-forward navigation produced zero hydration/browser errors. The approved visual baseline, global stylesheet, beach avatar and gallery implementation remain unchanged. Evidence: `/private/tmp/mahybe-hydration-20261017/`.
