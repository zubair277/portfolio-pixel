import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createConnection } from "node:net";
import { routes, documentResources, cssResources } from "./local-resources.mjs";

async function requireOutboundBlocked() {
  await new Promise((resolve, reject) => {
    const socket = createConnection({ host: "192.0.2.1", port: 80 });
    socket.setTimeout(2000);
    socket.once("connect", () => {
      socket.destroy();
      reject(new Error("External network was not blocked"));
    });
    socket.once("timeout", () => {
      socket.destroy();
      reject(new Error("Timeout does not prove a network denial"));
    });
    socket.once("error", (error) => {
      if (error.code === "EPERM" || error.code === "EACCES") resolve();
      else reject(error);
    });
  });
  console.log(
    "PASS: OS denied outbound non-loopback connection (EPERM/EACCES).",
  );
}
if (process.env.EXPECT_EXTERNAL_NETWORK_BLOCKED === "1")
  await requireOutboundBlocked();
const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  env: { ...process.env, PORT: "0" },
  stdio: ["ignore", "pipe", "pipe"],
});
let origin;
try {
  origin = await new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Local server startup timed out")),
      5000,
    );
    server.stdout.on("data", (data) => {
      const match = data.toString().match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) {
        clearTimeout(timer);
        resolve(match[0]);
      }
    });
    server.stderr.on("data", (data) => process.stderr.write(data));
    server.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    server.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Local server exited with ${code}`));
    });
  });
  const resources = new Set();
  for (const route of routes) {
    const url = `${origin}/${route}${route ? "/" : ""}`;
    const response = await fetch(url);
    assert.equal(response.status, 200, route);
    for (const resource of documentResources(await response.text(), url))
      resources.add(resource);
  }
  // Collect all local assets, including font URLs reachable through stylesheets.
  const fetched = new Set();
  for (const resource of resources) {
    const url = new URL(resource, origin);
    if (url.origin !== origin) continue; // Optional gallery images require internet; never fetch them in offline checks.
    assert.equal(url.origin, origin);
    const response = await fetch(url);
    assert.equal(response.status, 200, resource);
    if (resource.endsWith(".css")) {
      for (const nested of cssResources(await response.text(), url))
        resources.add(nested);
    } else await response.arrayBuffer();
    fetched.add(resource);
  }
  const audio = await fetch(`${origin}/assets/future-ambition-B2b881-9.ogg`, {
    headers: { Range: "bytes=0-99" },
  });
  assert.equal(audio.status, 206);
  assert.equal((await audio.arrayBuffer()).byteLength, 100);
  const missing = await fetch(`${origin}/missing-program/`);
  assert.equal(missing.status, 404);
  assert.ok((await missing.text()).includes("?File not found error"));
  console.log(
    `PASS: ${routes.length} production pages (optional Cloudinary images excluded from offline HTTP checks), ${fetched.size} HTTP resources, audio byte ranges and themed 404.`,
  );
  console.log(
    "Scope: static HTTP/resource checks; browser JavaScript, visual layout and media decoding are not exercised.",
  );
} finally {
  server.kill("SIGTERM");
}
