import { readdirSync, readFileSync, existsSync } from "node:fs";
import { resolve, join, relative } from "node:path";
import assert from "node:assert/strict";
import { routes, documentResources, cssResources } from "./local-resources.mjs";
const out = resolve("out");
const origin = "http://localhost";
const used = new Set();
function requireLocal(pathname) {
  if (pathname.startsWith("https://res.cloudinary.com/")) return;
  const target = join(out, decodeURIComponent(pathname));
  assert.ok(
    existsSync(target) || existsSync(join(target, "index.html")),
    `Missing resource ${pathname}`,
  );
  used.add(decodeURIComponent(pathname));
}
for (const route of routes) {
  const file = join(out, route, "index.html");
  assert.ok(existsSync(file), `Missing route ${route}`);
  const html = readFileSync(file, "utf8");
  assert.ok(html.includes("Program output"));
  const url = `${origin}/${route}${route ? "/" : ""}`;
  for (const resource of documentResources(html, url)) requireLocal(resource);
  // Only navigation links may point off-site; verify every internal navigation path too.
  for (const match of html.matchAll(/href="(\/[^"?#]*)/g))
    requireLocal(match[1]);
}
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}
for (const file of walk(out).filter((file) => file.endsWith(".css"))) {
  const url = `${origin}/${relative(out, file).split("\\").join("/")}`;
  for (const resource of cssResources(readFileSync(file, "utf8"), url))
    requireLocal(resource);
}
const content = JSON.parse(readFileSync("lib/content.json", "utf8"));
for (const item of [...content.projects, ...content.recommendations])
  requireLocal(item.image);
const unused = walk(resolve("public"))
  .map((file) => `/${relative(resolve("public"), file).split("\\").join("/")}`)
  .filter((path) => !used.has(path));
assert.deepEqual(
  unused,
  [],
  "Public assets not reached from markup, content or styles",
);
console.log(
  `PASS: ${routes.length} exported routes (gallery Cloudinary images allowed explicitly); ${used.size} local resources/links; every public asset used; no unexpected remote runtime resources, CSS imports or embeds.`,
);
