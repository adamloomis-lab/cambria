// Runs after both Vite builds. Writes one finished HTML file per route, plus
// 404.html, sitemap.xml, robots.txt and llms.txt.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildPage } from "./page.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const app = await import(pathToFileURL(join(ROOT, "dist-server", "entry-server.js")).href);

// The stylesheet goes in the page: one less round trip before anything shows.
let template = readFileSync(join(DIST, "index.html"), "utf8");
const link = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if (!link) throw new Error("[prerender] stylesheet link not found");
const css = readFileSync(join(DIST, link[1]), "utf8");
template = template.replace(link[0], () => `<style>${css}</style>`);
rmSync(join(DIST, link[1]));

const write = (path, file) => {
  const html = buildPage(template, app, path);
  const words = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ");
  if (/[\u2013\u2014]/.test(words)) throw new Error(`[prerender] a long dash slipped into ${path}`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};
for (const path of app.routes) write(path, join(DIST, path, "index.html"));
write("/404/", join(DIST, "404.html"));

const url = p => app.SITE_URL + p;
writeFileSync(join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${app.routes.map(p => `  <url><loc>${url(p)}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${url("/sitemap.xml")}\n`);
const s = app.site;
writeFileSync(join(DIST, "llms.txt"), `# Cambria's Bistro

> Family owned Italian restaurant and bar at ${s.street}, ${s.city}, ${s.state} ${s.zip}.

- Dining and takeout: ${s.phone}
- Reservations, parties and catering: ${s.bookPhone}
- Hours: Tuesday to Thursday 4 to 9 PM. Friday and Saturday noon to 9 PM. Sunday noon to 4 PM. Closed Monday.

## Pages
${app.routes.map(p => `- [${app.metaFor(p).name}](${url(p)}): ${app.metaFor(p).description}`).join("\n")}

## Common questions
${app.faqs.map(f => `- ${f.q} ${f.a}`).join("\n")}

## Menu
${app.menuGroups.map(g => `### ${g.title}\n${g.items.map(i => `- ${i.name}${i.price ? `, ${i.price}` : ""}${i.desc ? `. ${i.desc}` : ""}`).join("\n")}`).join("\n\n")}
`);
rmSync(join(ROOT, "dist-server"), { recursive: true, force: true });
console.log(`[prerender] ${app.routes.length} pages, css inlined (${(css.length / 1024).toFixed(1)} KB)`);
