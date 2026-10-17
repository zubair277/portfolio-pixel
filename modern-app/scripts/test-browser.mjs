import { chromium } from "playwright";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { isCloudinaryImageUrl } from "../lib/cloudinary-policy.mjs";
const content = JSON.parse(
  await readFile(new URL("../lib/content.json", import.meta.url), "utf8"),
);
const routes = [
  "/",
  "/resume/",
  "/projects/",
  "/hire/",
  ...content.projects.map((project) => `/projects/${project.slug}/`),
  "/clicks/",
];
const widths = [
  { width: 1440, height: 900 },
  { width: 1024, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 320, height: 740 },
];
const resultDir = resolve(process.env.BROWSER_RESULTS_DIR || "browser-results");
await mkdir(resultDir, { recursive: true });
const results = {
  started: new Date().toISOString(),
  checks: [],
  comparisons: [],
  errors: [],
  requests: [],
  referenceFailures: [],
};
const production = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: "0" },
  stdio: ["ignore", "pipe", "inherit"],
});
const origin = await new Promise((resolve, reject) => {
  production.stdout.on("data", (chunk) => {
    const match = String(chunk).match(/http:\/\/127\.0\.0\.1:\d+/);
    if (match) resolve(match[0]);
  });
  production.on("exit", (code) => reject(Error(`server exited ${code}`)));
});
let referenceServer, referenceOrigin;
const referenceIndex = process.argv.indexOf("--reference");
if (referenceIndex >= 0) {
  const root = resolve(process.argv[referenceIndex + 1]);
  referenceServer = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      );
      let file = resolve(root, "." + pathname);
      assert(file === root || file.startsWith(root + "/"));
      if (!extname(pathname))
        file =
          pathname === "/"
            ? resolve(root, "index.html")
            : file.replace(/\/$/, "") + ".html";
      const data = await readFile(file);
      res.setHeader(
        "content-type",
        {
          ".html": "text/html",
          ".js": "text/javascript",
          ".css": "text/css",
          ".woff2": "font/woff2",
          ".png": "image/png",
          ".svg": "image/svg+xml",
          ".ogg": "audio/ogg",
          ".m4a": "audio/mp4",
          ".pdf": "application/pdf",
        }[extname(file)] || "application/octet-stream",
      );
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("Missing original reference asset");
    }
  });
  await new Promise((done) => referenceServer.listen(0, "127.0.0.1", done));
  referenceOrigin = `http://127.0.0.1:${referenceServer.address().port}`;
}
const browser = await chromium
  .launch({
    headless: true,
    ...(process.env.BROWSER_EXECUTABLE_PATH
      ? { executablePath: process.env.BROWSER_EXECUTABLE_PATH }
      : {}),
  })
  .catch((error) => {
    production.kill();
    referenceServer?.close();
    throw error;
  });
results.chromium = browser.version();
results.origin = origin;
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
async function context(
  viewport,
  blocked = false,
  reference = false,
  reducedMotion = "reduce",
) {
  const ctx = await browser.newContext({ viewport, reducedMotion });
  ctx.setDefaultTimeout(8000);
  ctx.setDefaultNavigationTimeout(15000);
  if (blocked || reference)
    await ctx.route("**/*", (route) =>
      !/^https?:/.test(route.request().url()) ||
      ["127.0.0.1", "localhost"].includes(
        new URL(route.request().url()).hostname,
      )
        ? route.continue()
        : route.abort("blockedbyclient"),
    );
  ctx.on("page", (page) => {
    page.on("pageerror", (e) =>
      (reference ? results.referenceFailures : results.errors).push(String(e)),
    );
    page.on("console", (m) => {
      if (
        m.type() === "error" &&
        !(
          new URL(page.url()).pathname === "/clicks/" &&
          /Failed to load resource/.test(m.text()) &&
          isCloudinaryImageUrl(m.location().url)
        )
      )
        (reference ? results.referenceFailures : results.errors).push(m.text());
    });
    page.on("requestfailed", (r) => {
      if (
        isCloudinaryImageUrl(r.url()) &&
        r.resourceType() === "image" &&
        new URL(page.url()).pathname === "/clicks/"
      ) {
        (results.optionalGalleryFailures ??= []).push(r.url());
        return;
      }
      if (r.failure()?.errorText === "net::ERR_ABORTED") {
        (results.cancelledRequests ??= []).push(r.url());
        return;
      }
      (reference ? results.referenceFailures : results.errors).push({
        url: r.url(),
        failure: r.failure(),
      });
    });
    page.on("request", (r) => {
      if (!reference) {
        results.requests.push(r.url());
        if (
          isCloudinaryImageUrl(r.url()) &&
          (r.resourceType() !== "image" ||
            new URL(page.url()).pathname !== "/clicks/")
        )
          results.errors.push({
            url: r.url(),
            reason: "Cloudinary is allowed only for gallery images",
          });
      }
    });
    page.on("response", (r) => {
      if (
        !reference &&
        r.status() >= 400 &&
        !(
          new URL(page.url()).pathname === "/clicks/" &&
          r.request().resourceType() === "image" &&
          isCloudinaryImageUrl(r.url())
        )
      )
        results.errors.push({ url: r.url(), status: r.status() });
    });
  });
  return ctx;
}
async function ready(page) {
  await page.locator("main").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  await page.locator(".boot").waitFor({ state: "hidden", timeout: 10000 });
}
async function loadImages(page) {
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = "eager";
    await Promise.all(
      [...document.images].map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((done) => {
              img.onload = done;
              img.onerror = done;
              setTimeout(done, 3000);
            }),
      ),
    );
  });
}
async function metrics(page) {
  return page.evaluate(() => {
    const el = document.querySelector("main");
    const screen = document.querySelector('.screen, [class*="_screen_"]');
    const style = getComputedStyle(el);
    return {
      main: el.getBoundingClientRect().toJSON(),
      screen: screen?.getBoundingClientRect().toJSON(),
      font: style.fontFamily,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
      color: style.color,
      background: style.backgroundColor,
      documentWidth: document.documentElement.scrollWidth,
      viewport: innerWidth,
      text: el.innerText,
    };
  });
}
try {
  for (const viewport of process.argv.includes("--interactions-only")
    ? []
    : widths) {
    const ctx = await context(viewport);
    const page = await ctx.newPage();
    const refCtx = referenceOrigin ? await context(viewport, true, true) : null;
    const refPage = refCtx ? await refCtx.newPage() : null;
    for (const route of routes) {
      const slug =
        route === "/" ? "home" : route.split("/").filter(Boolean).join("-");
      await check(`route ${route} at ${viewport.width}px`, async () => {
        assert.equal((await page.goto(origin + route)).status(), 200);
        await ready(page);
        assert(await page.locator("main").innerText());
        await loadImages(page);
        assert(
          await page
            .locator("main img")
            .evaluateAll((images) =>
              images.every(
                (img) =>
                  img.src.startsWith("https://res.cloudinary.com/") ||
                  (img.complete && img.naturalWidth > 0),
              ),
            ),
        );
        assert((await metrics(page)).documentWidth <= viewport.width);
      });
      await loadImages(page);
      await page.screenshot({
        path: resolve(resultDir, `modern-${viewport.width}-${slug}.png`),
        fullPage: true,
      });
      const modern = await metrics(page);
      if (refPage && route !== "/clicks/") {
        await refPage.goto(
          referenceOrigin + (route === "/" ? "/" : route.replace(/\/$/, "")),
        );
        await ready(refPage);
        await refPage.waitForTimeout(3500);
        await loadImages(refPage);
        await refPage.screenshot({
          path: resolve(resultDir, `reference-${viewport.width}-${slug}.png`),
          fullPage: true,
        });
        results.comparisons.push({
          route,
          width: viewport.width,
          modern,
          reference: await metrics(refPage),
        });
      }
    }
    await ctx.close();
    await refCtx?.close();
  }
  for (const blocked of [false, true])
    for (const viewport of [widths[0], widths[3]]) {
      const ctx = await context(viewport, blocked);
      const page = await ctx.newPage();
      const prefix = `${blocked ? "blocked" : "normal"} ${viewport.width}px`;
      await check(prefix + " navigation and cards", async () => {
        await page.goto(origin);
        await ready(page);
        const tabs = page.locator('nav[aria-label="Programs"] a');
        assert.equal(await tabs.count(), 5);
        for (const route of [
          "/resume/",
          "/hire/",
          "/clicks/",
          "/projects/",
          "/",
        ]) {
          await tabs
            .nth(
              ["/", "/resume/", "/projects/", "/clicks/", "/hire/"].indexOf(
                route,
              ),
            )
            .click();
          await page.waitForURL(
            (url) =>
              url.pathname.replace(/\/$/, "") === route.replace(/\/$/, ""),
          );
          await ready(page);
        }
        await page.locator('nav[aria-label="Programs"] a').nth(2).click();
        await page.waitForURL(
          (url) => url.pathname.replace(/\/$/, "") === "/projects",
        );
        for (let i = 0; i < content.projects.length; i++) {
          await page.locator(".card").nth(i).click();
          await page.waitForURL(/\/projects\/[^/]+\/?$/);
          await ready(page);
          await page.locator(".back a").click();
          await page.waitForURL(
            (url) => url.pathname.replace(/\/$/, "") === "/projects",
          );
        }
      });
      await check(
        prefix + " all recommendations and role disclosures",
        async () => {
          await page.goto(origin);
          await ready(page);
          const recs = page.locator('button[aria-label^="Read all of"]');
          const count = await recs.count();
          assert.equal(count, content.recommendations.length);
          for (let i = 0; i < count; i++) {
            const button = page.locator(".toggle").nth(i);
            await button.click();
            assert.equal(await button.getAttribute("aria-expanded"), "true");
            await button.click();
            assert.equal(await button.getAttribute("aria-expanded"), "false");
          }
          await page.goto(origin + "/resume/");
          await ready(page);
          const buttons = page.locator('button[aria-label^="Show highlights"]');
          for (let i = 0; i < (await buttons.count()); i++) {
            await buttons.nth(i).click();
            assert.equal(
              await buttons.nth(i).getAttribute("aria-expanded"),
              "true",
            );
            await buttons.nth(i).click();
          }
        },
      );
      await check(prefix + " filters multi-select and clear", async () => {
        await page.goto(origin + "/resume/");
        await ready(page);
        assert.equal(
          await page.locator(".entry").count(),
          content.roles.length,
        );
        const chips = page.locator(".chips button");
        assert.equal(await chips.count(), content.filters.length);
        for (let i = 0; i < content.filters.length; i++) {
          await chips.nth(i).click();
          assert.equal(await chips.nth(i).getAttribute("aria-pressed"), "true");
          await page
            .getByRole("button", { name: "Clear", exact: true })
            .click();
          assert.equal(
            await page.locator(".entry").count(),
            content.roles.length,
          );
        }
        await page.getByRole("button", { name: "Python", exact: true }).click();
        assert.equal(await page.locator(".entry").count(), 1);
        await page.getByRole("button", { name: "React", exact: true }).click();
        assert.equal(
          await page.locator('.chips button[aria-pressed="true"]').count(),
          2,
        );
        await page.getByRole("button", { name: "Clear", exact: true }).click();
      });
      await check(
        prefix + " all lightboxes keyboard button backdrop and focus",
        async () => {
          for (const route of routes.filter(
            (route) => route.startsWith("/projects/") && route !== "/projects/",
          )) {
            await page.goto(origin + route);
            await ready(page);
            const shot = page.locator(".shot");
            for (const method of ["Escape", "button", "backdrop"]) {
              await shot.click();
              const dialog = page.getByRole("dialog");
              await dialog.waitFor();
              const box = await dialog.locator("img").boundingBox();
              assert(
                box && box.y < viewport.height && box.y + box.height > 0,
                "Lightbox image must be within the viewport",
              );
              if (method === "Escape")
                await page.screenshot({
                  path: resolve(
                    resultDir,
                    `lightbox-${blocked}-${viewport.width}-${route.split("/").filter(Boolean).at(-1)}.png`,
                  ),
                });
              await page.keyboard.press("Tab");
              assert(
                await dialog
                  .locator("button")
                  .evaluate((el) => el === document.activeElement),
              );
              await page.keyboard.press("Shift+Tab");
              assert(
                await dialog
                  .locator("button")
                  .evaluate((el) => el === document.activeElement),
              );
              if (method === "Escape") await page.keyboard.press("Escape");
              else if (method === "button")
                await dialog.locator("button").click();
              else await dialog.click({ position: { x: 5, y: 5 } });
              await dialog.waitFor({ state: "hidden" });
              assert(
                await shot.evaluate((el) => el === document.activeElement),
              );
            }
          }
        },
      );
      await check(prefix + " scroll keyboard and custom controls", async () => {
        await page.goto(origin);
        await ready(page);
        if (viewport.width > 575) {
          await page
            .getByRole("button", { name: "Scroll down", exact: true })
            .click();
          assert(await page.locator("main").evaluate((el) => el.scrollTop > 0));
          await page
            .getByRole("button", { name: "Scroll up", exact: true })
            .click();
          assert.equal(
            await page.locator("main").evaluate((el) => el.scrollTop),
            0,
          );
          await page.locator("main").focus();
          await page.keyboard.press("PageDown");
          await page.waitForTimeout(400);
          assert(await page.locator("main").evaluate((el) => el.scrollTop > 0));
          const track = page.locator(".scrollbar > div");
          await track.click({ position: { x: 5, y: 300 } });
          const before = await page
            .locator("main")
            .evaluate((el) => el.scrollTop);
          const thumb = await track.locator("span").boundingBox();
          await page.mouse.move(
            thumb.x + thumb.width / 2,
            thumb.y + thumb.height / 2,
          );
          await page.mouse.down();
          await page.mouse.move(
            thumb.x + thumb.width / 2,
            thumb.y + thumb.height / 2 - 70,
            { steps: 10 },
          );
          await page.mouse.up();
          assert(
            (await page.locator("main").evaluate((el) => el.scrollTop)) <
              before,
          );
        } else {
          await page.mouse.wheel(0, 600);
          await page.waitForTimeout(400);
          assert(await page.evaluate(() => scrollY > 0));
          assert.equal(await page.locator(".scrollbar").isVisible(), false);
        }
      });
      await check(prefix + " hover focus LEDs and reduced motion", async () => {
        await page.goto(origin);
        await ready(page);
        assert.equal(await page.locator(".boot, .loader").count(), 0);
        const key = page.getByRole("button", { name: "Play", exact: true });
        const before = await key.evaluate(
          (el) => getComputedStyle(el).backgroundColor,
        );
        await key.hover();
        assert.notEqual(
          await key.evaluate((el) => getComputedStyle(el).backgroundColor),
          before,
        );
        await key.focus();
        await page.keyboard.press("Tab");
        assert(
          await page
            .getByRole("button", { name: "Stop", exact: true })
            .evaluate(
              (el) =>
                el === document.activeElement &&
                getComputedStyle(el).outlineStyle === "solid",
            ),
        );
        assert.equal(
          await page
            .locator(".blinker")
            .evaluate((el) => getComputedStyle(el).animationName),
          "none",
        );
        assert(await page.locator(".plate > span:last-child span").isVisible());
      });
      await check(prefix + " decoded local audio and stop", async () => {
        await page.getByRole("button", { name: "Play", exact: true }).click();
        await page.waitForFunction(() => {
          const a = document.querySelector("audio");
          return !a.paused && a.currentTime > 0.15 && a.readyState >= 3;
        });
        assert(await page.locator(".led.on").count());
        assert(
          await page
            .locator("audio")
            .evaluate((a) => new URL(a.currentSrc).hostname === "127.0.0.1"),
        );
        await page.getByRole("button", { name: "Stop", exact: true }).click();
        assert(
          await page
            .locator("audio")
            .evaluate((a) => a.paused && a.currentTime === 0),
        );
      });
      await check(
        prefix + " verified contact actions and unavailable CV",
        async () => {
          await page.goto(origin + "/hire/");
          await ready(page);
          assert.equal(
            await page
              .getByRole("link", { name: "E-mail me" })
              .getAttribute("href"),
            "mailto:sayedzubair0304004@gmail.com",
          );
          assert.equal(
            await page
              .getByRole("link", { name: "LinkedIn", exact: true })
              .first()
              .getAttribute("href"),
            "https://www.linkedin.com/in/sayed-zubair/",
          );
          const cv = page.getByRole("link", {
            name: "CV pending",
            exact: true,
          });
          assert.equal(await cv.getAttribute("aria-disabled"), "true");
          assert.equal(await cv.getAttribute("href"), null);
          const unchangedUrl = page.url();
          assert.equal(await cv.isEnabled(), false);
          await cv.click({ force: true });
          await cv.focus();
          await page.keyboard.press("Enter");
          assert.equal(
            page.url(),
            unchangedUrl,
            "Unavailable CV must not navigate",
          );
          await page.goto(origin + "/resume/");
          await ready(page);
          const resumeCv = page.locator("a.download");
          assert.equal(await resumeCv.getAttribute("aria-disabled"), "true");
          assert.equal(await resumeCv.getAttribute("href"), null);
          const originalCv = await ctx.request.get(
            origin + "/cv/james-mahy-cv.pdf",
          );
          assert.equal(
            originalCv.status(),
            404,
            "Original owner's CV must not be publicly served",
          );
        },
      );
      if (blocked)
        await check(prefix + " external blocking enforced", async () => {
          assert.equal(
            await page.evaluate(async () => {
              try {
                await fetch("https://example.com");
                return false;
              } catch {
                return true;
              }
            }),
            true,
          );
          results.errors = results.errors.filter(
            (e) =>
              !(typeof e === "string" && e.includes("ERR_BLOCKED_BY_CLIENT")) &&
              !(e?.url === "https://example.com/"),
          );
        });
      await ctx.close();
    }
  const ctx = await context(widths[0], true, false, "no-preference");
  const page = await ctx.newPage();
  await check("startup typing and navigation animation timing", async () => {
    await page.goto(origin);
    await page.locator(".boot").waitFor();
    const start = Date.now();
    const a = await page.locator(".boot").innerText();
    await page.waitForTimeout(150);
    assert((await page.locator(".boot").innerText()).length > a.length);
    await page.locator(".boot").waitFor({ state: "hidden", timeout: 10000 });
    results.bootDurationMs = Date.now() - start;
    await page.locator('nav[aria-label="Programs"] a').nth(1).click();
    await page.locator(".loader").waitFor();
    const loading = Date.now();
    assert.equal(await page.locator(".stripes span").count(), 40);
    await page.locator(".loader").waitFor({ state: "hidden", timeout: 2500 });
    results.loadingDurationMs = Date.now() - loading;
    assert(
      results.loadingDurationMs >= 500 && results.loadingDurationMs < 1500,
    );
  });
  await ctx.close();
  await check(
    "no console errors failed requests or remote essential resources",
    async () => {
      assert.deepEqual(results.errors, []);
      assert(
        results.requests.every(
          (url) =>
            !/^https?:/.test(url) ||
            ["127.0.0.1", "localhost"].includes(new URL(url).hostname) ||
            url === "https://example.com/" ||
            isCloudinaryImageUrl(url),
        ),
      );
    },
  );
} finally {
  results.finished = new Date().toISOString();
  await writeFile(
    resolve(resultDir, "results.json"),
    JSON.stringify(results, null, 2),
  );
  await browser.close();
  production.kill();
  referenceServer?.close();
}
if (results.checks.some((c) => !c.passed)) process.exitCode = 1;
