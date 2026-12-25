// Favicons and the share image. Run with the preview server up: node scripts/icons.mjs
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { chromium } from "playwright";
const logo = JSON.parse(readFileSync("src/data/logo.json", "utf8"));
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#4a0e0e"/><svg x="9" y="7" width="46" height="50" viewBox="0 0 770 860"><path fill="#fff" fill-rule="evenodd" d="${logo.d}"/></svg></svg>`;
writeFileSync("public/favicon.svg", icon);
await sharp(Buffer.from(icon), { density: 300 }).resize(48).png().toFile("public/favicon-48.png");
await sharp(Buffer.from(icon.replace('rx="8"', "")), { density: 600 }).resize(180).png().toFile("public/apple-touch-icon.png");
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
await p.goto(process.argv[2] ?? "http://127.0.0.1:5231/");
await p.addStyleTag({ content: `.strip,.top,.now,.tent-card{display:none!important}.table-hero{min-height:630px!important;height:630px;padding:0!important}.setting{height:570px!important}` });
await p.waitForTimeout(600);
await sharp(await p.screenshot()).jpeg({ quality: 84 }).toFile("public/og.jpg");
await b.close();
