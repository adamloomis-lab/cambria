// Turns the originals in /assets into the responsive AVIF + WebP files the site
// serves from /img, plus the manifest the pages read. Run `npm run images` after
// adding or replacing a photo.
import sharp from "sharp";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public/img");
mkdirSync(OUT, { recursive: true });

const SETS = [
  { dir: "photos", widths: [480, 900, 1400, 1800], webp: 72, avif: 50 },
  { dir: "cutouts", widths: [240, 420, 700, 1000], webp: 78, avif: 55 },
];
// Files already made from the same photo are left alone, and leftovers are cleared out at the end.
const fresh = (out, src) => existsSync(out) && statSync(out).mtimeMs > statSync(src).mtimeMs;
const wanted = new Set();
const manifest = {};
for (const set of SETS)
  for (const file of readdirSync(join(ROOT, "assets", set.dir)).filter(f => /\.(webp|png|jpe?g)$/.test(f))) {
    const src = join(ROOT, "assets", set.dir, file);
    const key = parse(file).name;
    const { width: w, height: h } = await sharp(src).metadata();
    const widths = set.widths.filter(x => x <= w);
    if (w > widths.at(-1) * 1.15 && w < set.widths.at(-1)) widths.push(w);
    await Promise.all(widths.flatMap(x => {
      const base = sharp(src).resize({ width: x });
      return ["webp", "avif"].flatMap(kind => {
        const out = join(OUT, `${key}-${x}.${kind}`);
        wanted.add(`${key}-${x}.${kind}`);
        return fresh(out, src) ? [] : [base.clone()[kind]({ quality: set[kind], effort: 6 }).toFile(out)];
      });
    }));
    manifest[key] = { w, h, widths };
  }
for (const f of readdirSync(OUT)) if (!wanted.has(f)) rmSync(join(OUT, f));
writeFileSync(join(ROOT, "src/data/images.json"), JSON.stringify(manifest, null, 1) + "\n");
console.log(`${Object.keys(manifest).length} images written to public/img`);
