import assert from "node:assert/strict";
import { build } from "esbuild";
import { JSDOM } from "jsdom";
import { createElement, act } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { mkdir, mkdtemp, writeFile, rm } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

await mkdir("browser-results", { recursive: true });
const temporary = await mkdtemp(
  join(resolve("browser-results"), "hydration-test-"),
);
let root;
const { getProgram, isActiveTab, tabs } = await import("../lib/programs.ts");
try {
  // Exercise the real Computer, replacing only Next's routing context and Link.
  const bundle = await build({
    entryPoints: ["components/Computer.tsx"],
    bundle: true,
    platform: "node",
    format: "esm",
    jsx: "automatic",
    write: false,
    external: ["react", "react-dom", "react-dom/*", "motion/react"],
    plugins: [
      {
        name: "test-router",
        setup(builder) {
          builder.onResolve(
            { filter: /^next\/(navigation|link)$/ },
            ({ path }) => ({ path, namespace: "test-router" }),
          );
          builder.onLoad(
            { filter: /.*/, namespace: "test-router" },
            ({ path }) => ({
              contents:
                path === "next/navigation"
                  ? "export function usePathname() { return globalThis.__computerTestPath; }"
                  : "import {createElement} from 'react'; export default function Link({children,...props}) { return createElement('a',props,children); }",
              loader: "js",
            }),
          );
        },
      },
    ],
  });
  const modulePath = join(temporary, "Computer.mjs");
  await writeFile(modulePath, bundle.outputFiles[0].contents);
  const { Computer } = await import(pathToFileURL(modulePath).href);
  const element = () =>
    createElement(Computer, null, createElement("div", null, "Route content"));
  const recoverable = [];
  // The screenshot's exact mismatch: server believes /hire, browser is /clicks/.
  globalThis.__computerTestPath = "/hire/";
  const html = renderToString(element());
  const dom = new JSDOM(`<div id="test">${html}</div>`, {
    url: "http://localhost/clicks/",
  });
  dom.window.matchMedia = () => ({
    matches: true,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  });
  class ResizeObserver {
    observe() {}
    disconnect() {}
  }
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    HTMLElement: dom.window.HTMLElement,
    Element: dom.window.Element,
    ResizeObserver,
    IS_REACT_ACT_ENVIRONMENT: true,
  });
  Object.defineProperty(globalThis, "navigator", {
    value: dom.window.navigator,
    configurable: true,
  });
  dom.window.HTMLElement.prototype.scrollTo = () => {};
  const mount = dom.window.document.getElementById("test");
  globalThis.__computerTestPath = "/clicks/";
  await act(async () => {
    root = hydrateRoot(mount, element(), {
      onRecoverableError: (error) => recoverable.push(String(error)),
    });
  });
  assert.deepEqual(
    recoverable,
    [],
    "Different server/client route contexts must hydrate without errors",
  );
  function assertRoute(path) {
    assert.equal(
      mount.querySelector(".status-bar > span").textContent,
      `${38911 - getProgram(path).bytes} basic bytes free`,
    );
    assert.equal(
      mount.querySelector(".outer").classList.contains("clicks-program"),
      path.replace(/\/+$/, "") === "/clicks",
    );
    for (const [href] of tabs) {
      const tab = mount.querySelector(
        `nav[aria-label="Programs"] a[href="${href}"]`,
      );
      assert.equal(
        tab.getAttribute("aria-current"),
        isActiveTab(path, href) ? "page" : null,
      );
      assert.equal(tab.classList.contains("active"), isActiveTab(path, href));
    }
    assert.equal(
      mount
        .querySelector(".plate > span")
        .textContent.replace(/\s+/g, " ")
        .trim(),
      "zubair 37",
    );
  }
  assertRoute("/clicks/");
  assert.equal(
    mount.querySelector(".loader"),
    null,
    "Initial route resolution must not trigger a navigation loading overlay",
  );
  for (const path of [
    "/hire/",
    "/",
    "/resume/",
    "/projects/notifyiq/",
    "/clicks/",
  ]) {
    globalThis.__computerTestPath = path;
    await act(async () => root.render(element()));
    assertRoute(path);
  }
  await act(async () => root.unmount());
  root = undefined;
  dom.window.close();
  console.log(
    "PASS: real Computer hydrates mismatched /hire -> /clicks contexts without recoverable errors; subsequent routing, active tabs, gallery class, byte counts and zubair 37 remain correct.",
  );
} finally {
  if (root) await act(async () => root.unmount());
  await rm(temporary, { recursive: true, force: true });
}
