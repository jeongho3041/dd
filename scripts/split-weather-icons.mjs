import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { exportFramedCardIcon } from "./lib/framed-card-icon.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const src = path.join(root, "public/images/weather-cat-sprite.png");
const outDir = path.join(root, "public/images/weather-cats");

const meta = await sharp(src).metadata();
const w = meta.width;
const h = meta.height;
const cols = 3;
const rows = 2;
const cellW = Math.floor(w / cols);
const cellH = Math.floor(h / rows);
const pad = Math.floor(Math.min(cellW, cellH) * 0.1);

const crops = {
  clear: { col: 0, row: 0 },
  cloudy: { col: 1, row: 0 },
  rain: { col: 2, row: 0 },
  snow: { col: 0, row: 1 },
  wind: { col: 1, row: 1 },
  storm: { col: 2, row: 1 },
};

for (const [name, { col, row }] of Object.entries(crops)) {
  const left = col * cellW + pad;
  const top = row * cellH + pad;
  const width = cellW - pad * 2;
  const height = cellH - pad * 2;

  const extracted = await sharp(src)
    .extract({ left, top, width, height })
    .toBuffer();

  await exportFramedCardIcon(extracted, path.join(outDir, `${name}.png`));
  console.log(`Wrote ${name}.png`);
}
