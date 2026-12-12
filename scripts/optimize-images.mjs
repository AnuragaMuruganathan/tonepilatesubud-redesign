// Resizes and compresses the original Tone Pilates assets into public/images as WebP,
// at two widths each, and writes src/lib/images.json for the <Picture> component.
// Originals live in assets-original/ (git-ignored), so only the small WebP files ship.
// Run: npm run images
import sharp from "sharp";
import { mkdir, writeFile, readdir, unlink } from "node:fs/promises";
import path from "node:path";

const SRC = "assets-original";
const OUT = "public/images";

// name: [source file, widths, quality]
const MAP = {
  // photographs
  studio: ["Experience-1.png", [480, 860], 74],
  "pink-stretch": ["Experience-1-Homepage.png", [640], 76],
  "bw-hands": ["Experience-2-Homepage.png", [640], 76],
  "pink-ring": ["Experience-3-Homepage.png", [640], 76],
  "bw-bridge": ["Experience-4-Homepage.png", [640], 76],
  "pink-silhouette": ["Experience-5-Homepage.png", [640], 76],
  "ball-smile": ["Experience-3.png", [640, 790], 74],
  "ring-portrait": ["Experience-4-1.png", [400, 640, 1080], 72],
  "three-friends": ["Group-1.jpg", [640, 914], 74],
  "three-heads": ["RHT07364-1.jpg", [400, 640, 1080], 72],
  "ring-reformer": ["RHT07579-1.jpg", [640, 1080], 72],
  "duo-reformer": ["Services-1.png", [640, 1080], 72],
  "arms-wide": ["Service-2-1.png", [640, 1168], 72],
  "duo-kneel": ["Services-3.png", [640, 768], 74],
  "bridge-reformer": ["Service-4.png", [640, 754], 74],
  "teacher-reformer": ["Teacher-12.png", [640, 1080], 72],
  team: ["Teacher-5-1.png", [459], 78],
  dita: ["Dita-2.png", [640, 1080], 74],
  natasya: ["Natasya-3.png", [640, 1080], 74],
  dea: ["Dea-4.png", [640, 1080], 74],
  // the site's own textures and motifs
  "tex-brown": ["2-3-e1742396221928.webp", [951], 70],
  "tex-mustard": ["1-4-e1742395771636.webp", [958], 70],
  "tex-green": ["3-3-e1742396085400.webp", [958], 70],
  "swirl-green": ["VISUAL.png", [960], 72],
  "fig-move": ["13-1.png", [200, 420], 80],
  "fig-breathe": ["12-2.png", [260, 520], 80],
  "fig-grow": ["11-1.png", [260, 520], 80],
  "fig-private": ["11-1-1.png", [120], 80],
  "fig-duet": ["22-1.png", [200], 80],
  "fig-group": ["33-1.png", [200], 80],
  "script-tone-your-flow": ["Toon-Your-Flow.png", [420, 806], 82],
  "script-first-flow": ["The-First-Flow.png", [300, 600], 82],
  spiral: ["logo.png", [192, 547], 82],
};

await mkdir(OUT, { recursive: true });
for (const f of await readdir(OUT)) if (f.endsWith(".webp")) await unlink(path.join(OUT, f));

const manifest = {};
let total = 0;
for (const [name, [file, widths, quality]] of Object.entries(MAP)) {
  const input = sharp(path.join(SRC, file), { failOn: "none" });
  const meta = await input.metadata();
  const srcs = [];
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    const out = path.join(OUT, `${name}-${width}.webp`);
    const info = await sharp(path.join(SRC, file), { failOn: "none" })
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6, alphaQuality: 90, smartSubsample: true })
      .toFile(out);
    total += info.size;
    srcs.push({ w: info.width, src: `/images/${name}-${info.width}.webp` });
  }
  const largest = srcs[srcs.length - 1];
  manifest[name] = { w: largest.w, h: Math.round((meta.height / meta.width) * largest.w), srcs };
}
await writeFile("src/lib/images.json", JSON.stringify(manifest, null, 1));
console.log(`${Object.keys(manifest).length} images, ${(total / 1024 / 1024).toFixed(2)} MB written to ${OUT}`);
