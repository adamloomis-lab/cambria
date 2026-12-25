// Local preview. Serves dist the way Netlify does (folders to index.html, real 404s).
// Nothing typed into a form here leaves this computer: the booking times are read
// live from the restaurant's system, but every request or message is answered with a
// pretend success instead of being sent.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync } from "node:zlib";

const DIST = join(fileURLToPath(new URL("..", import.meta.url)), "dist");
const port = Number(process.env.PORT || 5231);
const HUB = "https://hub.cambriasbistro.com";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".webp": "image/webp", ".avif": "image/avif", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };
const cache = new Map();

createServer(async (req, res) => {
  const u = new URL(req.url, "http://x");
  const path = decodeURIComponent(u.pathname);
  if (req.method === "POST") {
    req.resume();
    const json = path === "/hub/api/reserve";
    return res.writeHead(200, { "Content-Type": json ? "application/json" : "text/html" }).end(json ? '{"status":"requested"}' : "ok");
  }
  if (path === "/hub/api/availability" || path === "/hub/api/site-feed") {
    try {
      const r = await fetch(HUB + path.slice(4) + u.search);
      return res.writeHead(r.status, { "Content-Type": "application/json" }).end(await r.text());
    } catch { return res.writeHead(502).end("{}"); }
  }
  if (/^\/events(\/|$)/.test(path)) return res.writeHead(301, { Location: "/parties/" }).end();
  let file = normalize(join(DIST, path));
  if (!file.startsWith(DIST)) return res.writeHead(400).end();
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith("/")) return res.writeHead(301, { Location: `${path}/${u.search}` }).end();
    file = join(file, "index.html");
  }
  const found = existsSync(file);
  if (!found) file = join(DIST, "404.html");
  const ext = extname(file), type = TYPES[ext] ?? "application/octet-stream";
  let body = readFileSync(file);
  if (ext === ".js") body = Buffer.from(body.toString().replaceAll(HUB, "/hub"));
  const headers = { "Content-Type": type, "Cache-Control": /^\/(assets|img|fonts)\//.test(path) ? "max-age=600" : "no-cache" };
  if (/text|json|svg|xml|javascript/.test(type) && /br/.test(req.headers["accept-encoding"] ?? "")) {
    const key = file + statSync(file).mtimeMs;
    if (!cache.has(key)) cache.set(key, brotliCompressSync(body));
    return res.writeHead(found ? 200 : 404, { ...headers, "Content-Encoding": "br" }).end(cache.get(key));
  }
  res.writeHead(found ? 200 : 404, headers).end(body);
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}/`));
