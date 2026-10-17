import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
import { act } from "react";
import { createRoot } from "react-dom/client";
const dom = new JSDOM(
  '<!doctype html><html><body><div class="screen"><main id="main-content"><div id="test"></div></main></div></body></html>',
  { url: "http://localhost/" },
);
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  HTMLElement: dom.window.HTMLElement,
  Element: dom.window.Element,
  IS_REACT_ACT_ENVIRONMENT: true,
});
Object.defineProperty(globalThis, "navigator", {
  value: dom.window.navigator,
  configurable: true,
});
Object.defineProperty(dom.window, "matchMedia", {
  value: () => ({
    matches: true,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  }),
});
let scrollCalls = 0;
let networkCalls = 0;
const denyNetwork = () => {
  networkCalls += 1;
  throw new Error("Network APIs are disabled in interaction tests");
};
Object.assign(globalThis, { fetch: denyNetwork });
Object.assign(dom.window, {
  fetch: denyNetwork,
  XMLHttpRequest: denyNetwork,
  WebSocket: denyNetwork,
});
Object.defineProperty(dom.window.HTMLElement.prototype, "scrollTo", {
  value: () => {
    scrollCalls += 1;
  },
});
const { Resume, Recommendation, Screenshot } =
  await import("../components/Content");
const data = (await import("../lib/content")).default;
const mount = document.getElementById("test")!;
const root = createRoot(mount);
const click = async (el: Element) => {
  await act(async () => {
    el.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
  });
};
await act(async () => root.render(<Resume />));
assert.equal(
  mount.querySelector("a.download")?.getAttribute("aria-disabled"),
  "true",
);
assert.equal(mount.querySelector("a.download")?.getAttribute("href"), null);
assert.equal(mount.querySelectorAll(".entry").length, data.roles.length);
await click(
  [...mount.querySelectorAll(".chips button")].find(
    (el) => el.textContent === "Python",
  )!,
);
assert.equal(mount.querySelectorAll(".entry").length, 1);
assert.equal(
  mount.querySelector(".chips button.active")?.getAttribute("aria-pressed"),
  "true",
);
await click(
  [...mount.querySelectorAll(".chips button")].find(
    (el) => el.textContent === "React",
  )!,
);
assert.ok(
  mount.querySelectorAll(".entry").length > 2,
  "Multiple filters must match any selected technology",
);
const beforeClear = scrollCalls;
await click(mount.querySelector(".clear")!);
assert.equal(
  scrollCalls,
  beforeClear + 1,
  "Clearing filters resets the scroller",
);
assert.equal(mount.querySelectorAll(".entry").length, data.roles.length);
const more = mount.querySelector(".entry .toggle")!;
await click(more);
assert.equal(more.getAttribute("aria-expanded"), "true");
assert.equal(mount.querySelector(".entry ul")?.hasAttribute("hidden"), false);
await click(more);
assert.equal(mount.querySelector(".entry ul")?.hasAttribute("hidden"), true);
await act(async () =>
  root.render(<Recommendation item={data.recommendations[0]} />),
);
await click(mount.querySelector(".toggle")!);
assert.equal(mount.querySelector("blockquote")?.className, "");
await click(mount.querySelector(".toggle")!);
assert.equal(mount.querySelector("blockquote")?.className, "clamped");
await act(async () => root.render(<Screenshot project={data.projects[0]} />));
await click(mount.querySelector(".shot")!);
assert.ok(document.querySelector('[role="dialog"]'));
assert.equal(document.activeElement?.textContent, "Close [esc]");
await act(async () =>
  document.dispatchEvent(
    new dom.window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
  ),
);
assert.equal(document.querySelector('[role="dialog"]'), null);
assert.equal(document.activeElement, mount.querySelector(".shot"));
assert.equal(networkCalls, 0, "Interactions must not call network APIs");
const { getProgram, isActiveTab } = await import("../lib/programs");
for (const path of [
  "/",
  "/resume",
  "/projects",
  "/hire",
  "/projects/notifyiq",
  "/projects/solar-crm-hub",
  "/projects/aitd",
]) {
  assert.deepEqual(
    getProgram(path),
    getProgram(`${path}/`),
    "Trailing slash must preserve program metadata",
  );
}
assert.equal(getProgram("/resume/").bytes, 17408);
assert.equal(getProgram("/hire/").file, "HIRE.ME");
assert.equal(getProgram("/missing/").file, "NOT.FOUND");
assert.equal(isActiveTab("/projects/solar-crm-hub/", "/projects"), true);
assert.equal(isActiveTab("/projects-other", "/projects"), false);
const { documentResources, cssResources } =
  await import("./local-resources.mjs");
for (const html of [
  '<img src="https://remote.invalid/image.png">',
  '<source srcset="//cdn.invalid/image.png 2x">',
  '<link rel="stylesheet" href="https://cdn.invalid/style.css">',
]) {
  assert.throws(
    () => documentResources(html, "http://localhost/"),
    /Remote runtime resource/,
  );
}
assert.throws(
  () =>
    cssResources(
      '@import "https://cdn.invalid/font.css";',
      "http://localhost/style.css",
    ),
  /Remote CSS resource/,
);
assert.throws(
  () =>
    cssResources(
      "background:url(//cdn.invalid/image.png)",
      "http://localhost/style.css",
    ),
  /Remote CSS resource/,
);
assert.equal(
  documentResources(
    '<a href="https://github.com/zubair277">Github</a>',
    "http://localhost/",
  ).size,
  0,
);
const { cloudinaryImageUrl } = await import("../lib/cloudinary");
const { isCloudinaryImageUrl } = await import("../lib/cloudinary-policy.mjs");
const photoUrl = cloudinaryImageUrl(
  "my-cloud",
  "photos/green field",
  "thumbnail",
);
assert.equal(
  photoUrl,
  "https://res.cloudinary.com/my-cloud/image/upload/c_fill,g_auto,w_640,h_480,f_auto,q_auto/photos/green%20field",
);
assert.ok(
  cloudinaryImageUrl("my-cloud", "portrait", "viewer")?.includes(
    "c_limit,w_2400,h_2400,f_auto,q_auto",
  ),
);
for (const id of [
  "",
  "../escape",
  "https://elsewhere/photo",
  "folder//photo",
  "folder?token=x",
])
  assert.equal(cloudinaryImageUrl("my-cloud", id, "thumbnail"), null);
assert.equal(cloudinaryImageUrl("", "photo", "thumbnail"), null);
assert.ok(isCloudinaryImageUrl(photoUrl));
assert.equal(
  documentResources(
    `<img srcset="${photoUrl} 640w, ${cloudinaryImageUrl("my-cloud", "photo-2", "thumbnail", 320)} 320w">`,
    "http://localhost/clicks/",
  ).size,
  2,
);
assert.equal(
  isCloudinaryImageUrl("https://res.cloudinary.com.evil/image/upload/a/b"),
  false,
);
assert.equal(
  isCloudinaryImageUrl("https://res.cloudinary.com/cloud/video/upload/a/b"),
  false,
);
assert.ok(
  documentResources(`<img src="${photoUrl}">`, "http://localhost/clicks/").has(
    photoUrl!,
  ),
);
assert.throws(
  () => documentResources(`<img src="${photoUrl}">`, "http://localhost/"),
  /Remote runtime resource/,
);
assert.throws(
  () =>
    documentResources(
      `<script src="${photoUrl}"></script>`,
      "http://localhost/clicks/",
    ),
  /Remote runtime resource/,
);
await act(async () => root.unmount());
console.log(
  "PASS: filters, clear scroll reset, disclosures, lightbox/focus, route metadata and resource guards; network APIs disabled.",
);
