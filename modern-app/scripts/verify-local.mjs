import { readdirSync, readFileSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import assert from "node:assert/strict";
const out = resolve("out");
const routes = [
  "",
  "resume",
  "hire",
  "projects",
  "projects/bearly-fit",
  "projects/sosa",
  "projects/daily-diamond",
];
for (const route of routes) {
  const file = join(out, route, "index.html");
  assert.ok(existsSync(file), `Missing route ${route}`);
  const html = readFileSync(file, "utf8");
  assert.ok(html.includes("Program output"));
  assert.ok(!/<iframe\b/i.test(html));
  assert.ok(!/<script[^>]+src=["']https?:/i.test(html), "Remote script");
  for (const match of html.matchAll(/(?:src|href)="(\/[^"?#]*)/g)) {
    const target = join(out, decodeURIComponent(match[1]));
    assert.ok(
      existsSync(target) || existsSync(join(target, "index.html")),
      `Missing resource ${match[1]}`,
    );
  }
}
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}
for (const file of walk(out).filter((file) => file.endsWith(".css"))) {
  const css = readFileSync(file, "utf8");
  for (const match of css.matchAll(/url\(["']?(\/[^)"']+)/g))
    assert.ok(
      existsSync(join(out, decodeURIComponent(match[1]))),
      `Missing CSS asset ${match[1]}`,
    );
  assert.ok(!/url\(["']?https?:/i.test(css), "Remote CSS asset");
}
console.log(
  "PASS: seven exported routes, local links/assets/fonts, no iframe, no remote scripts or CSS assets.",
);
