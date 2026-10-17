import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { routes } from "./local-resources.mjs";
const banned =
  /James Mahy|james\.mahy|JamesMahy|james-mahy|mahybe|MAHY-64|Bristol|20 Years|Bearly Fit|Daily Diamond|\bSoSa\b|Cevo Studios|LRQA|NatWest Rooster/i;
for (const route of routes) {
  const document = new JSDOM(
    await readFile(`out/${route ? route + "/" : ""}index.html`, "utf8"),
  ).window.document;
  assert(
    !banned.test(document.documentElement.textContent),
    `Original-owner content on ${route}`,
  );
  assert(document.title.includes("Sayed Zubair"));
  if (route === "hire" || route === "resume") {
    const cv = document.querySelector(
      route === "hire" ? ".actions .outlined" : "a.download",
    );
    assert.equal(cv?.getAttribute("aria-disabled"), "true");
    assert.equal(cv?.getAttribute("href"), null);
  }
  const canonical = document
    .querySelector('link[rel="canonical"]')
    ?.getAttribute("href");
  assert.equal(
    canonical,
    `https://www.sayedzubair.com/${route}${route ? "/" : ""}`,
  );
  assert.equal(
    document.querySelector('meta[property="og:url"]')?.getAttribute("content"),
    canonical,
  );
  const person = JSON.parse(
    document.querySelector('script[type="application/ld+json"]').textContent,
  );
  assert.equal(person.name, "Sayed Zubair");
  assert.equal(person.email, "sayedzubair0304004@gmail.com");
  assert.equal(person.sameAs.length, 3);
  for (const el of document.querySelectorAll("img[src],a[href]"))
    assert(
      !banned.test(el.getAttribute("src") || el.getAttribute("href")),
      `Original-owner link/image on ${route}`,
    );
}
const sitemap = new JSDOM(await readFile("out/sitemap.xml", "utf8"), {
  contentType: "application/xml",
}).window.document;
assert.equal(sitemap.querySelectorAll("loc").length, routes.length);
for (const path of [
  "cv/james-mahy-cv.pdf",
  "projects/bearly-fit/index.html",
  "projects/sosa/index.html",
  "projects/daily-diamond/index.html",
])
  await assert.rejects(
    access("out/" + path),
    `Original-owner resource still exported: ${path}`,
  );
console.log(
  `PASS: ${routes.length} personalized routes, canonical/Open Graph/Person metadata, sitemap and no original-owner public content/resources.`,
);
