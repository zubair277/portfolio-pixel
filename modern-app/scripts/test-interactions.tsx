import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
import React, { act } from "react";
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
Object.defineProperty(dom.window.HTMLElement.prototype, "scrollTo", {
  value: () => {},
});
const { Resume, Recommendation, Screenshot } =
  await import("../components/Content");
const data = (await import("../lib/content.json")).default;
const mount = document.getElementById("test")!;
const root = createRoot(mount);
const click = async (el: Element) => {
  await act(async () => {
    el.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
  });
};
await act(async () => root.render(<Resume />));
assert.equal(mount.querySelectorAll(".entry").length, 12);
await click(
  [...mount.querySelectorAll(".chips button")].find(
    (el) => el.textContent === "Kotlin",
  )!,
);
assert.equal(mount.querySelectorAll(".entry").length, 2);
assert.equal(
  mount.querySelector(".chips button.active")?.getAttribute("aria-pressed"),
  "true",
);
await click(
  [...mount.querySelectorAll(".chips button")].find(
    (el) => el.textContent === "PHP",
  )!,
);
assert.ok(
  mount.querySelectorAll(".entry").length > 2,
  "Multiple filters must match any selected technology",
);
await click(mount.querySelector(".clear")!);
assert.equal(mount.querySelectorAll(".entry").length, 12);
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
await act(async () => root.unmount());
console.log(
  "PASS: filters, OR matching, clear, role/recommendation expansion, lightbox, Escape and focus restoration.",
);
