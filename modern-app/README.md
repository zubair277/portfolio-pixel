# James Mahy — local C64 portfolio reconstruction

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

## Checks

```sh
npm run typecheck
npm test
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

DOM tests cover technology filtering/clearing and scroll reset, disclosures, lightbox Escape/focus, route metadata, and remote-resource guards with network APIs disabled. Export verification checks all eight routes and every public asset, including images, source sets, fonts, stylesheets, audio and icons.

`test:local` starts an ephemeral local production server and checks routes, required resources, audio ranges and the 404. `test:offline` runs that check under macOS sandbox-exec, proves non-loopback connections are denied, and tests with only localhost networking allowed. It does not exercise browser JavaScript, visual layout or actual media decoding. `test:browser` uses standalone Playwright with Chromium. It starts and stops an ephemeral local production server, checks eight routes at 1440, 1024, 768, 390 and 320px, and exercises interactions on desktop/mobile with normal networking and external HTTP blocked. It checks actual audio decoding, startup/loading animations, PDF viewing, hover/focus and browser errors. Chromium’s internal PDF extension resources are allowed; external HTTP is blocked. An intentional example.com fetch proves blocking. Next’s cancelled speculative prefetch requests are recorded separately from genuine failures. Screenshots and JSON evidence are written to ignored `browser-results/`. The optional reference comparison server reads the supplied mirror without modifying it; the default test has no dependency on HTTrack files.

Set `BROWSER_EXECUTABLE_PATH` to an existing Chromium/Chrome executable if using a locally installed browser, and optionally `BROWSER_RESULTS_DIR` to choose the evidence directory. Install the browser once before disconnecting the internet; the application itself does not require Playwright or a browser download to run. See the workspace [removal audit](../HTTRACK_REMOVAL_AUDIT.md) for verified results and known differences.

## Structure

- `app/`: eight pages, static project routing, metadata, not-found page and measured CRT styles.
- `components/Computer.tsx`: cabinet, program navigation, memory status, custom scrollbar and local music.
- `components/Boot.tsx`, `useLoadingSound.ts`: reference startup and synthesized tape effects.
- `components/Content.tsx`: résumé filters, expandable content and accessible screenshot overlay.
- `components/Sprite.tsx`: pure server-rendered pixel sprites, without client hydration.
- `components/PhotographyGallery.tsx`, `RetroDialog.tsx`: responsive photo grid, loading states and accessible multi-photo viewer.
- `lib/cloudinary.ts`, `lib/gallery.ts`: public cloud-name configuration, optimized image URLs and typed photo entries.
- `lib/programs.ts`: normalized route/program metadata and navigation.
- `lib/content.json`: typed original page content and sprite colors.
- `lib/reference-inventory.json`: file signatures, sizes and SHA-256 hashes of the download.
- `public/`: local images, extracted inline portraits, font, audio, icon and PDF.
- `scripts/`: production static server and repeatable checks.

See [RECONSTRUCTION.md](./RECONSTRUCTION.md) for the reference analysis, completed checklist and missing assets. The source-specific CSS preserves the reference's dimensions while Tailwind supplies layout utilities. Webpack is used for consistent local builds in environments that restrict Turbopack worker ports. Reduced-motion preferences disable animation. Development/build scripts disable Next telemetry. Browser verification restored reference control spacing and fixed mobile lightbox image visibility; boot/audio timing and local asset content are preserved.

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

`npm run test:gallery` server-renders and hydrates the real gallery with **test-only** photo metadata and intercepts image delivery with deterministic geometric fixtures. It checks grid columns, internal scrolling, lazy loading, aspect ratios, keyboard/mouse controls, focus, loading/failure states (including image completion before hydration) and offline behavior at all five widths. Evidence goes to `browser-results/gallery/`. These fixtures do not configure production or prove delivery from your real Cloudinary account. Real photo delivery must be checked after entering your cloud name and public IDs. The general route/interaction evidence for this feature is in `browser-results/clicks/`.
