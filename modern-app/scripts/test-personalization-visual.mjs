import { chromium } from "playwright";
import { createServer } from "node:http";
import {
  readFile,
  stat,
  writeFile,
  mkdir,
  mkdtemp,
  rm,
  readdir,
} from "node:fs/promises";
import { resolve, extname, sep, join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

const content = JSON.parse(await readFile("lib/content.json", "utf8"));
const baseline = JSON.parse(
  await readFile(
    "test-fixtures/approved-personalization/baseline.json",
    "utf8",
  ),
);
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const hash = async (path) => sha256(await readFile(path));
assert.equal(baseline.schemaVersion, 1);
assert.equal(baseline.branding, "zubair 37");
for (const [path, expected] of Object.entries(baseline.hashes))
  assert.equal(
    await hash(path),
    expected,
    `Protected UI/config changed: ${path}`,
  );
assert.equal(
  await hash(baseline.historicalReference.configuration),
  baseline.historicalReference.configurationSha256,
  "Historical configuration changed",
);
assert.equal(
  await hash(baseline.archive),
  baseline.archiveSha256,
  "Approved export archive changed",
);
const routes = [
  "/",
  "/resume/",
  "/projects/",
  "/hire/",
  "/clicks/",
  ...content.projects.map((project) => `/projects/${project.slug}/`),
];
assert.deepEqual(
  [...routes].sort(),
  [...baseline.routes].sort(),
  "Route catalogue changed; requires an explicitly approved baseline update",
);

async function serve(directory) {
  const root = resolve(directory);
  const server = createServer(async (req, res) => {
    try {
      let file = resolve(
        root,
        "." + decodeURIComponent(new URL(req.url, "http://localhost").pathname),
      );
      assert(file.startsWith(root + sep) || file === root);
      if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
      const mime = {
        ".html": "text/html",
        ".js": "text/javascript",
        ".css": "text/css",
        ".png": "image/png",
        ".svg": "image/svg+xml",
        ".woff2": "font/woff2",
        ".txt": "text/plain",
        ".xml": "application/xml",
      };
      res.setHeader(
        "Content-Type",
        mime[extname(file)] || "application/octet-stream",
      );
      res.end(await readFile(file));
    } catch {
      res.statusCode = 404;
      res.end("Not found");
    }
  });
  await new Promise((done, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", done);
  });
  return { server, origin: `http://127.0.0.1:${server.address().port}` };
}

const selectors = [
  ".outer",
  ".limiter",
  ".case",
  ".bezel",
  ".innerBezel",
  ".screen",
  ".tabs",
  ".row",
  ".scroller",
  ".status-bar",
  ".plate",
  ".player",
  ".plate > span:first-child",
];
async function measure(page) {
  return page.evaluate(
    (selectors) =>
      Object.fromEntries(
        selectors.map((selector) => {
          const el = document.querySelector(selector);
          const c = getComputedStyle(el),
            rect = el.getBoundingClientRect();
          const properties = [
            "color",
            "backgroundColor",
            "fontFamily",
            "fontSize",
            "lineHeight",
            "borderColor",
            "borderWidth",
            "borderRadius",
            "boxShadow",
            "paddingTop",
            "paddingRight",
            "paddingBottom",
            "paddingLeft",
            "marginLeft",
            "marginRight",
            "gap",
            "display",
            "flexDirection",
            "overflowY",
          ];
          return [
            selector,
            {
              styles: Object.fromEntries(
                properties
                  // Preserve the existing flex auto-margin exception: actual edges remain checked.
                  .filter(
                    (p) => selector !== ".limiter" || !p.startsWith("margin"),
                  )
                  .map((p) => [p, c[p]]),
              ),
              box: {
                x: rect.x,
                width: rect.width,
                y: rect.y,
                height: rect.height,
              },
              structure: [...el.children]
                .map((child) => ({
                  tag: child.tagName,
                  className: child.className,
                }))
                .filter((child) => !String(child.className).includes("loader")),
            },
          ];
        }),
      ),
    selectors,
  );
}
async function ready(page, url) {
  assert.equal((await page.goto(url)).status(), 200, `Missing route ${url}`);
  await page.evaluate(() => document.fonts.ready);
  await page.locator("main").waitFor();
  await page.locator(".boot").waitFor({ state: "hidden" });
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = "eager";
    await Promise.all([...document.images].map((img) => img.decode()));
  });
  await page.waitForTimeout(300);
  assert.equal(
    (await page.locator(".plate > span:first-child").innerText())
      .replace(/\s+/g, " ")
      .trim(),
    baseline.branding,
  );
  assert(await page.locator(".plate > span:first-child").isVisible());
  assert(await page.locator(".player").isVisible());
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    "Horizontal overflow",
  );
}
async function stableScreenshot(page, path) {
  // Image decode completion precedes Chromium's final raster/compositor work.
  // Like Playwright's screenshot assertions, require consecutive identical captures.
  await page.bringToFront();
  let previous;
  for (let attempt = 0; attempt < 10; attempt++) {
    const current = await page.screenshot({
      fullPage: true,
      animations: "disabled",
    });
    if (previous?.equals(current)) {
      await writeFile(path, current);
      return current;
    }
    previous = current;
    await page.waitForTimeout(100);
  }
  assert.fail(`Screenshot did not stabilize: ${path}`);
}
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? walk(join(directory, entry.name))
          : [join(directory, entry.name)],
      ),
    )
  ).flat();
}

const resultDir = resolve(
  process.env.BROWSER_RESULTS_DIR || "browser-results/personalization-after",
);
await mkdir(resultDir, { recursive: true });
const temporaryExport = await mkdtemp(
  join(tmpdir(), "approved-personalization-"),
);
let before, after, browser;
const results = {
  comparisons: [],
  errors: [],
  baseline: "test-fixtures/approved-personalization/baseline.json",
  archiveSha256: baseline.archiveSha256,
  protectedHashes: baseline.hashes,
  note: "Approved personalized export compared against current build on identical routes; exact PNGs plus structure/styles and all box coordinates. Historical original baseline retained separately.",
};
try {
  // Only the checked-in, hash-verified fixture is extracted; never recapture from out here.
  execFileSync("tar", [
    "-xzf",
    resolve(baseline.archive),
    "-C",
    temporaryExport,
  ]);
  assert.deepEqual(
    (await walk(temporaryExport))
      .map((p) => p.slice(temporaryExport.length + 1))
      .sort(),
    baseline.files.map((f) => f.path).sort(),
    "Approved fixture inventory changed",
  );
  for (const file of baseline.files)
    assert.equal(
      await hash(join(temporaryExport, file.path)),
      file.sha256,
      `Approved fixture changed: ${file.path}`,
    );
  before = await serve(temporaryExport);
  after = await serve("out");
  browser = await chromium.launch({
    headless: true,
    // Use one deterministic software renderer for both pixel-art snapshots.
    args: ["--disable-gpu"],
    ...(process.env.BROWSER_EXECUTABLE_PATH
      ? { executablePath: process.env.BROWSER_EXECUTABLE_PATH }
      : {}),
  });
  for (const viewport of baseline.viewports) {
    const { width } = viewport;
    const context = await browser.newContext({
      viewport,
      reducedMotion: "reduce",
    });
    await context.route("**/*", (route) =>
      /^https?:/.test(route.request().url()) &&
      !["127.0.0.1", "localhost"].includes(
        new URL(route.request().url()).hostname,
      )
        ? route.abort()
        : route.continue(),
    );
    // Use the same foreground renderer for both snapshots; background tabs can
    // rasterize scaled pixel-art images differently in Chromium.
    const page = await context.newPage();
    for (const route of routes) {
      const slug =
        route === "/" ? "home" : route.split("/").filter(Boolean).join("-");
      await ready(page, before.origin + route);
      const oldMetrics = await measure(page);
      const expected = await stableScreenshot(
        page,
        join(resultDir, `expected-${width}-${slug}.png`),
      );
      await ready(page, after.origin + route);
      const newMetrics = await measure(page);
      for (const selector of selectors) {
        const a = oldMetrics[selector],
          b = newMetrics[selector];
        assert.deepEqual(
          b.structure,
          a.structure,
          `${width}px ${route} ${selector} structure`,
        );
        assert.deepEqual(
          b.styles,
          a.styles,
          `${width}px ${route} ${selector} styles`,
        );
        // Original <1px tolerance retained; y/height now checked on every box at every width.
        for (const key of ["x", "width", "y", "height"])
          assert(
            Math.abs(a.box[key] - b.box[key]) < 1,
            `${width}px ${route} ${selector} ${key} changed: ${a.box[key]} -> ${b.box[key]}`,
          );
      }
      const brand = newMetrics[".plate > span:first-child"].box,
        player = newMetrics[".player"].box;
      assert(
        brand.x + brand.width <= player.x ||
          player.x + player.width <= brand.x ||
          brand.y + brand.height <= player.y ||
          player.y + player.height <= brand.y,
        "Branding overlaps music controls",
      );
      const project = content.projects.find(
        (project) => route === `/projects/${project.slug}/`,
      );
      if (project)
        assert.equal(
          await page.locator(".project-header h1").innerText(),
          project.name,
        );
      const actual = await stableScreenshot(
        page,
        join(resultDir, `actual-${width}-${slug}.png`),
      );
      assert.equal(
        sha256(actual),
        sha256(expected),
        `${width}px ${route} screenshot changed (expected/actual PNGs saved)`,
      );
      results.comparisons.push({
        width,
        route,
        passed: true,
        branding: baseline.branding,
        screenshotSha256: sha256(actual),
        before: oldMetrics,
        after: newMetrics,
      });
      console.log(
        `PASS visual ${width}px ${route} — exact screenshot, geometry, styles and zubair 37`,
      );
    }
    await context.close();
  }
  console.log(
    `PASS: ${results.comparisons.length} approved-personalization visual comparisons; historical baseline untouched.`,
  );
} catch (error) {
  results.errors.push(String(error));
  throw error;
} finally {
  await writeFile(
    join(resultDir, "results.json"),
    JSON.stringify(results, null, 2),
  );
  await browser?.close();
  for (const served of [before, after])
    if (served) await new Promise((done) => served.server.close(done));
  await rm(temporaryExport, { recursive: true, force: true });
}
