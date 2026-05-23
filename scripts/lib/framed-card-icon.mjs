import fs from "fs";
import sharp from "sharp";

/** 스프라이트 카드 일러스트 베이지 테두리 반경 (변 대비) */
export const CARD_FRAME_RADIUS_RATIO = 0.125;

export const CARD_BG = { r: 245, g: 240, b: 232, alpha: 1 };

/**
 * 스프라이트 셀 → 카드 테두리가 PNG 가장자리와 UI 프레임에 맞도록 출력
 */
export async function exportFramedCardIcon(input, outputPath, { size = 256 } = {}) {
  const radius = Math.max(8, Math.round(size * CARD_FRAME_RADIUS_RATIO));
  const tmp = `${outputPath}.${process.pid}.tmp.png`;

  const mask = Buffer.from(
    `<svg width="${size}" height="${size}">
      <rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="white"/>
    </svg>`
  );

  await sharp(input)
    .resize(size, size, { fit: "cover", position: "center" })
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toFile(tmp);

  fs.renameSync(tmp, outputPath);
  return { size, radius };
}
