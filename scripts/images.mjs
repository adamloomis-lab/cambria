// Turns the originals in /assets into the responsive AVIF + WebP files the site
// serves from /img, plus the manifest the pages read. Run `npm run images` after
// adding or replacing a photo.
import sharp from "sharp";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public/img");
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const SETS = [
  { dir: "photos", widths: [480, 900, 1400, 1800], webp: 72, avif: 50 },
  { dir: "cutouts", widths: [240, 420, 700, 1000], webp: 78, avif: 55 },
];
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
      return [
        base.clone().webp({ quality: set.webp, effort: 6 }).toFile(join(OUT, `${key}-${x}.webp`)),
        base.clone().avif({ quality: set.avif, effort: 6 }).toFile(join(OUT, `${key}-${x}.avif`)),
      ];
    }));
    manifest[key] = { w, h, widths };
  }
writeFileSync(join(ROOT, "src/data/images.json"), JSON.stringify(manifest, null, 1) + "\n");
console.log(`${Object.keys(manifest).length} images written to public/img`);
