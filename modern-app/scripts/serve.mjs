import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { resolve, extname, sep } from "node:path";
const directory = resolve("out");
if (!existsSync(directory)) {
  console.error("Run npm run build before npm start.");
  process.exit(1);
}
const types = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",
};
const server = createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
  } catch {
    res.writeHead(400);
    res.end();
    return;
  }
  // Chromium’s built-in PDF viewer requests this conventional icon path.
  if (pathname === "/favicon.ico") {
    res.writeHead(302, { Location: "/icon.svg" });
    res.end();
    return;
  }
  let file = resolve(directory, "." + pathname);
  if (file !== directory && !file.startsWith(directory + sep)) {
    res.writeHead(403);
    res.end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory())
    file = resolve(file, "index.html");
  if (!existsSync(file) || !statSync(file).isFile()) {
    res.statusCode = 404;
    file = resolve(directory, "404.html");
  }
  const size = statSync(file).size;
  const range = req.headers.range;
  res.setHeader(
    "Content-Type",
    types[extname(file)] ?? "application/octet-stream",
  );
  res.setHeader("Accept-Ranges", "bytes");
  if (range) {
    const match = /^bytes=(\d+)-(\d*)$/.exec(range);
    if (!match) {
      res.writeHead(416);
      res.end();
      return;
    }
    const start = Number(match[1]),
      end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
    if (start > end || start >= size) {
      res.writeHead(416, { "Content-Range": `bytes */${size}` });
      res.end();
      return;
    }
    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": end - start + 1,
    });
    if (req.method === "HEAD") res.end();
    else createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.setHeader("Content-Length", size);
  if (req.method === "HEAD") res.end();
  else createReadStream(file).pipe(res);
});
server.listen(Number(process.env.PORT ?? 3000), "127.0.0.1", () => {
  const address = server.address();
  const port =
    typeof address === "object" && address ? address.port : process.env.PORT;
  console.log(`Local production site: http://127.0.0.1:${port}`);
});
