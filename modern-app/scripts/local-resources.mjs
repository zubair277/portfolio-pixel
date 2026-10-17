import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { isCloudinaryImageUrl } from "../lib/cloudinary-policy.mjs";

const content = JSON.parse(
  readFileSync(new URL("../lib/content.json", import.meta.url), "utf8"),
);
export const routes = [
  "",
  "resume",
  "clicks",
  "hire",
  "projects",
  ...content.projects.map((project) => `projects/${project.slug}`),
];

/** Collect resources that load automatically; external navigation remains allowed. */
export function documentResources(html, pageUrl) {
  const dom = new JSDOM(html);
  const document = dom.window.document;
  assert.equal(
    document.querySelector("iframe, embed, object"),
    null,
    "External embed",
  );
  const resources = new Set();
  const add = (value, image = false) => {
    if (!value || value.startsWith("data:")) return;
    const url = new URL(value, pageUrl);
    if (
      image &&
      /^\/clicks\/?$/.test(new URL(pageUrl).pathname) &&
      isCloudinaryImageUrl(url.href)
    ) {
      resources.add(url.href);
      return;
    }
    assert.equal(
      url.origin,
      new URL(pageUrl).origin,
      `Remote runtime resource: ${url}`,
    );
    resources.add(url.pathname);
  };
  for (const element of document.querySelectorAll("[src]"))
    add(element.getAttribute("src"), element.tagName === "IMG");
  for (const element of document.querySelectorAll("[srcset]")) {
    // Commas inside Cloudinary transformation URLs are part of the URL, not separators.
    for (const entry of element
      .getAttribute("srcset")
      .matchAll(/(\S+)(?:\s+[^,]*)?(?:,\s*|$)/g))
      add(entry[1].replace(/,+$/, ""), element.tagName === "IMG");
  }
  for (const element of document.querySelectorAll("link[href]")) {
    if (
      /(?:stylesheet|preload|modulepreload|prefetch|icon|manifest)/.test(
        element.rel,
      )
    )
      add(element.getAttribute("href"));
  }
  for (const element of document.querySelectorAll("[style]")) {
    for (const resource of cssResources(element.getAttribute("style"), pageUrl))
      resources.add(resource);
  }
  dom.window.close();
  return resources;
}

export function cssResources(css, stylesheetUrl) {
  const resources = new Set();
  const add = (value) => {
    if (value.startsWith("data:") || value.startsWith("#")) return;
    const url = new URL(value, stylesheetUrl);
    assert.equal(
      url.origin,
      new URL(stylesheetUrl).origin,
      `Remote CSS resource: ${url}`,
    );
    resources.add(url.pathname);
  };
  for (const match of css.matchAll(
    /url\(\s*(?:"([^"]+)"|'([^']+)'|([^\s)]+))\s*\)/g,
  ))
    add(match[1] ?? match[2] ?? match[3]);
  for (const match of css.matchAll(/@import\s+["']([^"']+)["']/g))
    add(match[1]);
  return resources;
}
