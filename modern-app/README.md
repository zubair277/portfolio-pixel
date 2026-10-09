# James Mahy — local C64 portfolio reconstruction

A React reconstruction of the supplied HTTrack snapshot, using Next.js App Router, TypeScript, Tailwind CSS, Motion for React and Lucide React. The original download is untouched.

## Install and launch

Requires Node.js 20.9 or later and npm. From this workspace:

```sh
cd modern-app
npm ci
npm run dev
```

Open **http://127.0.0.1:3000**. If another process uses that port, Next prints its alternate port. Dependency installation needs internet initially; development and production use local content and assets.

## Production, offline

```sh
npm run build
npm start
```

Open **http://127.0.0.1:3000**. `npm start` serves the static `out/` export using only Node's standard library, including audio byte-range support. Set `PORT=8080 npm start` to choose a different port. You can also serve `out/` with any static HTTP server; directory index routing is required. `next start` is not used because this project is configured for static export.

After building, `out/` contains everything needed to run the website offline. It can be copied to another machine with a static HTTP server; Node dependencies are not needed to serve it. Optional outbound social/project links and email open their original destinations.

## Checks

```sh
npm run typecheck
npm test
npm run build
npm run verify
```

DOM tests cover multi-select technology filters and clearing, role/recommendation expansion, lightbox Escape and focus restoration. Export verification checks all seven routes and their local resources, and rejects remote scripts, remote CSS assets and iframes. Visual browser QA remains outstanding; see the reconstruction report.

## Structure

- `app/`: seven pages, static project routing, metadata, not-found page and measured CRT styles.
- `components/Computer.tsx`: cabinet, program navigation, memory status, custom scrollbar and local music.
- `components/Boot.tsx`, `useLoadingSound.ts`: reference startup and synthesized tape effects.
- `components/Content.tsx`: sprites, résumé filters, expandable content and accessible screenshot overlay.
- `lib/content.json`: typed original page content and sprite colors.
- `lib/reference-inventory.json`: file signatures, sizes and SHA-256 hashes of the download.
- `public/`: local images, extracted inline portraits, font, audio, icon and PDF.
- `scripts/`: production static server and repeatable checks.

See [RECONSTRUCTION.md](./RECONSTRUCTION.md) for the reference analysis, completed checklist and missing assets. The source-specific CSS preserves the reference's dimensions while Tailwind supplies layout utilities. Webpack is used for consistent local builds in environments that restrict Turbopack worker ports. Reduced-motion preferences disable animation.
