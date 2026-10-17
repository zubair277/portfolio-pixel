// Render the real gallery component with test-only data, using the bundler already
// installed by tsx. Production configuration and photographs remain untouched.
import { build } from "esbuild";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { PhotographyGallery } from "../components/PhotographyGallery.tsx";
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const directory = resolve(
  process.env.BROWSER_RESULTS_DIR || "browser-results/gallery",
);
await mkdir(directory, { recursive: true });
const photos = Array.from({ length: 60 }, (_, index) => ({
  id: `fixture-${index}`,
  publicId: `verification/frame-${index}`,
  title: `Test frame ${index + 1}`,
  description:
    index === 0
      ? "Controlled test image; not a published photograph."
      : undefined,
  alt: `Geometry fixture ${index + 1}`,
  width: index === 1 ? 600 : 1200,
  height: index === 1 ? 900 : 900,
  category: index === 0 ? "Test fixture" : undefined,
}));
const bundle = await build({
  stdin: {
    contents: `import React from 'react';import {hydrateRoot} from 'react-dom/client';import {PhotographyGallery} from './components/PhotographyGallery';hydrateRoot(document.getElementById('main-content'),<PhotographyGallery cloudName="verification-only" photos={${JSON.stringify(photos)}}/>);`,
    loader: "tsx",
    resolveDir: resolve("."),
  },
  bundle: true,
  format: "iife",
  platform: "browser",
  write: false,
  define: { "process.env.NODE_ENV": '"production"' },
  jsx: "automatic",
});
const originalHtml = await readFile("out/clicks/index.html", "utf8");
const galleryMarkup = renderToString(
  createElement(PhotographyGallery, {
    cloudName: "verification-only",
    photos,
  }),
);
// This harness strips Next's shell scripts and hydrates only the gallery below.
// Supply the known /clicks host context explicitly; the real Computer applies
// this class after hydration, covered by test-computer-hydration and browser tests.
const fixture = originalHtml
  .replace('class="outer"', 'class="outer clicks-program"')
  .replace(
    /(<main\b[^>]*>)[\s\S]*?(<\/main>)/,
    (_, open, close) => open + galleryMarkup + close,
  )
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
  .replace(
    "</body>",
    '<script src="/gallery-verification.js"></script></body>',
  );
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: "0" },
  stdio: ["ignore", "pipe", "inherit"],
});
const origin = await new Promise((done, reject) => {
  server.stdout.on("data", (d) => {
    const match = String(d).match(/http:\/\/127\.0\.0\.1:\d+/);
    if (match) done(match[0]);
  });
  server.once("error", reject);
});
const browser = await chromium
  .launch({
    headless: true,
    ...(process.env.BROWSER_EXECUTABLE_PATH
      ? { executablePath: process.env.BROWSER_EXECUTABLE_PATH }
      : {}),
  })
  .catch((error) => {
    server.kill();
    throw error;
  });
const results = {
  checks: [],
  errors: [],
  expectedImageFailures: [],
  requests: [],
  fixtures: true,
  chromium: browser.version(),
};
async function check(name, fn) {
  try {
    await fn();
    results.checks.push({ name, passed: true });
    console.log("PASS " + name);
  } catch (error) {
    results.checks.push({ name, passed: false, error: String(error) });
    console.log("FAIL " + name + ": " + error.message);
  }
}
try {
  for (const width of [1440, 1024, 768, 390, 320]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 768 ? 1024 : 844 },
      reducedMotion: "reduce",
    });
    context.setDefaultTimeout(8000);
    let failure = false;
    let delay = false;
    const imageRequests = [];
    await context.route("**/*", async (route) => {
      const req = route.request();
      const url = new URL(req.url());
      if (url.origin === origin && url.pathname === "/clicks/")
        return route.fulfill({ contentType: "text/html", body: fixture });
      if (
        url.origin === origin &&
        url.pathname === "/gallery-verification.js"
      ) {
        // Let SSR images complete (or fail) before hydration, as on a slow device.
        await new Promise((done) => setTimeout(done, 100));
        return route.fulfill({
          contentType: "text/javascript",
          body: bundle.outputFiles[0].text,
        });
      }
      if (url.hostname === "res.cloudinary.com") {
        assert.equal(req.resourceType(), "image");
        assert(url.pathname.startsWith("/verification-only/image/upload/"));
        imageRequests.push(req.url());
        results.requests.push(req.url());
        if (failure) {
          results.expectedImageFailures.push(req.url());
          return route.abort("internetdisconnected");
        }
        if (delay) await new Promise((done) => setTimeout(done, 400));
        const index = Number(url.pathname.match(/frame-(\d+)/)?.[1] ?? 0);
        const photo = photos[index];
        return route.fulfill({
          contentType: "image/svg+xml",
          body: `<svg xmlns="http://www.w3.org/2000/svg" width="${photo.width}" height="${photo.height}"><rect width="100%" height="100%" fill="${index === 1 ? "#667755" : "#556677"}"/><circle cx="50%" cy="50%" r="100" fill="#aaffee"/></svg>`,
        });
      }
      if (url.origin === origin || !/^https?:/.test(req.url()))
        return route.continue();
      results.errors.push("Unexpected remote request " + req.url());
      return route.abort();
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => results.errors.push(String(e)));
    page.on("console", (m) => {
      const expectedImageError =
        /Failed to load resource/.test(m.text()) &&
        m
          .location()
          .url.startsWith(
            "https://res.cloudinary.com/verification-only/image/upload/",
          );
      if (m.type() === "error" && !expectedImageError)
        results.errors.push(m.text());
    });
    await page.goto(origin + "/clicks/");
    await page.locator(".photo-card").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await check(
      `gallery ${width}px grid internal scroll lazy loading`,
      async () => {
        assert.equal(await page.locator(".photo-card").count(), photos.length);
        const count = width > 1100 ? 3 : width < 360 ? 1 : 2;
        assert.equal(
          await page
            .locator(".photo-grid")
            .evaluate(
              (el) =>
                getComputedStyle(el).gridTemplateColumns.split(" ").length,
            ),
          count,
        );
        assert.equal(
          await page
            .locator("main")
            .evaluate((el) => getComputedStyle(el).overflowY),
          "auto",
        );
        assert(
          await page.evaluate(
            () =>
              document.documentElement.scrollHeight <= innerHeight + 1 &&
              document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        assert(
          imageRequests.length < photos.length,
          "Off-screen thumbnails should remain lazy",
        );
        const before = await page.locator(".photo-card").first().boundingBox();
        await page
          .locator(".photo-card img")
          .first()
          .waitFor({ state: "visible" });
        assert(
          await page
            .locator(".photo-card img")
            .first()
            .evaluate((el) => el.naturalWidth > 0),
        );
        const after = await page.locator(".photo-card").first().boundingBox();
        assert.equal(before.height, after.height);
        await page.locator("main").hover();
        await page.mouse.wheel(0, 500);
        await page.waitForTimeout(300);
        assert(await page.locator("main").evaluate((el) => el.scrollTop > 0));
        await page.locator("main").evaluate((el) => el.scrollTo(0, 0));
        await page.screenshot({
          path: resolve(directory, `gallery-${width}.png`),
        });
      },
    );
    await check(
      `viewer ${width}px arrows wrap mouse keys aspect focus scroll lock`,
      async () => {
        const first = page.locator(".photo-card").first();
        await first.click();
        const dialog = page.getByRole("dialog");
        await dialog.waitFor();
        assert(await page.locator(".outer").evaluate((el) => el.inert));
        assert.equal(
          await page.evaluate(() => document.body.style.overflow),
          "hidden",
        );
        assert(
          await page
            .getByRole("button", { name: "Close [esc]", exact: true })
            .evaluate((el) => el === document.activeElement),
        );
        assert(
          await dialog
            .locator("img")
            .evaluate((el) =>
              el.src.includes("c_limit,w_2400,h_2400,f_auto,q_auto"),
            ),
        );
        await page.keyboard.press("ArrowRight");
        await page
          .getByRole("heading", { name: "Test frame 2", exact: true })
          .waitFor();
        await dialog.locator("img.is-loaded").waitFor();
        const box = await dialog.locator("img").boundingBox();
        assert(box.x >= 0 && box.y >= 0 && box.x + box.width <= width + 1);
        assert(Math.abs(box.width / box.height - 600 / 900) < 0.03);
        await page.getByRole("button", { name: "Previous photograph" }).click();
        await page
          .getByRole("heading", { name: "Test frame 1", exact: true })
          .waitFor();
        await page.keyboard.press("ArrowLeft");
        await page
          .getByRole("heading", { name: "Test frame 60", exact: true })
          .waitFor();
        await page.keyboard.press("ArrowRight");
        await page.keyboard.press("Tab");
        assert(
          await dialog.evaluate((el) => el.contains(document.activeElement)),
        );
        await page.keyboard.press("Shift+Tab");
        assert(
          await dialog.evaluate((el) => el.contains(document.activeElement)),
        );
        await dialog.locator("img").click();
        assert(await dialog.isVisible());
        await page.screenshot({
          path: resolve(directory, `viewer-${width}.png`),
        });
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        assert(await first.evaluate((el) => el === document.activeElement));
        assert.equal(
          await page.evaluate(() => document.body.style.overflow),
          "",
        );
        assert.equal(
          await page.locator(".outer").evaluate((el) => el.inert),
          false,
        );
        for (const close of ["button", "backdrop"]) {
          await first.click();
          await dialog.waitFor();
          if (close === "button")
            await page
              .getByRole("button", { name: "Close [esc]", exact: true })
              .click();
          else await dialog.click({ position: { x: 3, y: 3 } });
          await dialog.waitFor({ state: "hidden" });
          assert(await first.evaluate((el) => el === document.activeElement));
        }
      },
    );
    await check(`loading and isolated image failure ${width}px`, async () => {
      delay = true;
      await page.reload();
      await page.locator(".photo-card").first().waitFor();
      assert(await page.locator('.photo-image[aria-busy="true"]').count());
      await page.locator(".photo-card img.is-loaded").first().waitFor();
      delay = false;
      await page.locator(".photo-card").first().click();
      await page.getByRole("dialog").waitFor();
      failure = true;
      await page.keyboard.press("ArrowRight");
      await page.getByRole("dialog").getByText("FRAME UNAVAILABLE").waitFor();
      assert(await page.getByRole("dialog").isVisible());
      failure = false;
      await page.keyboard.press("ArrowRight");
      await page.getByRole("dialog").locator("img.is-loaded").waitFor();
      await page.keyboard.press("Escape");
      failure = true;
      await page.reload();
      await page
        .locator(".photo-card")
        .first()
        .getByText("FRAME UNAVAILABLE")
        .waitFor();
      await page
        .getByRole("status")
        .filter({ hasText: "Some frames" })
        .waitFor();
      await page.screenshot({
        path: resolve(directory, `failed-${width}.png`),
      });
    });
    await check(`offline gallery still interactive ${width}px`, async () => {
      await context.setOffline(true);
      await page.getByRole("status").filter({ hasText: "OFFLINE." }).waitFor();
      await page.locator(".photo-card").first().click();
      await page.getByRole("dialog").getByText("FRAME UNAVAILABLE").waitFor();
      await page.keyboard.press("ArrowRight");
      await page
        .getByRole("heading", { name: "Test frame 2", exact: true })
        .waitFor();
      await page.keyboard.press("Escape");
      await page.screenshot({
        path: resolve(directory, `offline-${width}.png`),
      });
      await context.setOffline(false);
    });
    await context.close();
  }
  assert.deepEqual(results.errors, []);
} finally {
  await writeFile(
    resolve(directory, "results.json"),
    JSON.stringify(results, null, 2),
  );
  await browser.close();
  server.kill();
}
if (results.checks.some((check) => !check.passed)) process.exitCode = 1;
console.log(
  "Fixture images only: live Cloudinary delivery requires your account and public IDs.",
);
