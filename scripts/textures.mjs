// Weaves the fabrics behind the pages: black table linen, wine plaster and white linen.
// Everything is drawn from numbers and tiles without a seam. Run `node scripts/textures.mjs`.
import sharp from "sharp";
const N = 480;
let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
// Smooth noise that wraps at the edge
const cloud = cells => {
  const g = Array.from({ length: cells * cells }, rnd), s = t => t * t * (3 - 2 * t);
  return (x, y) => {
    const u = (x / N) * cells, v = (y / N) * cells, i = Math.floor(u), j = Math.floor(v), a = s(u - i), b = s(v - j);
    const at = (p, q) => g[(q % cells) * cells + (p % cells)];
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b - 0.5;
  };
};
const threads = () => Array.from({ length: N / 3 }, () => rnd() - 0.5);
const weave = () => {
  const warp = threads(), weft = threads(), slubA = cloud(24), slubB = cloud(24);
  return (x, y) => {
    const i = Math.floor(x / 3), j = Math.floor(y / 3), over = (i + j) % 2;
    const round = over ? [-0.35, 0.5, -0.2][x % 3] : [-0.35, 0.5, -0.2][y % 3];
    return round + (over ? warp[i] + slubA(x, (y * 0.25) | 0) : weft[j] + slubB((x * 0.25) | 0, y)) * 0.9;
  };
};
const plaster = () => {
  const a = cloud(3), b = cloud(8), c = cloud(20), d = cloud(60);
  return (x, y) => a(x, y) * 0.7 + b(x, y) * 0.6 + c(x, y) * 0.45 + d(x, y) * 0.3 + (rnd() - 0.5) * 0.34;
};
const SET = {
  "linen-ink": { base: [23, 13, 12], amp: [19, 14, 13], f: weave(), q: 74 },
  "linen-white": { base: [239, 241, 241], amp: [11, 11, 11], f: weave(), q: 72 },
  "plaster-wine": { base: [74, 14, 14], amp: [21, 9, 9], f: plaster(), q: 90 },
};
for (const [name, { base, amp, f, q }] of Object.entries(SET)) {
  const px = Buffer.alloc(N * N * 3);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const v = f(x, y);
    for (let k = 0; k < 3; k++) px[(y * N + x) * 3 + k] = Math.max(0, Math.min(255, Math.round(base[k] + amp[k] * v)));
  }
  const { size } = await sharp(px, { raw: { width: N, height: N, channels: 3 } }).webp({ quality: q, effort: 6 }).toFile(`public/tex/${name}.webp`);
  console.log(name, `${(size / 1024).toFixed(1)} KB`);
}
