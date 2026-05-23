import fs from "fs";
import sharp from "sharp";

/** complete-cat 기준: 테두리 바깥 사각 영역 제거 */
export const DEFAULT_RADIUS_RATIO = 76 / 512;

/**
 * @param {object} opts
 * @param {number} [opts.size]
 * @param {number} [opts.radiusRatio] - 클립 모서리 반경 (기준 변 대비)
 * @param {number} [opts.insetRatio] - 안쪽 프레임 여백 (세로형 카드 아이콘용)
 */
export async function processRoundedIcon(
  inputPath,
  outputPath,
  { size, radiusRatio = DEFAULT_RADIUS_RATIO, insetRatio = 0 } = {}
) {
  const meta = await sharp(inputPath).metadata();
  const targetSize = size ?? Math.max(meta.width ?? 256, meta.height ?? 256);
  const inset = Math.round(targetSize * insetRatio);
  const inner = targetSize - inset * 2;
  const radius = Math.max(6, Math.round(inner * radiusRatio));

  const mask = Buffer.from(
    `<svg width="${targetSize}" height="${targetSize}">
      <rect x="${inset}" y="${inset}" width="${inner}" height="${inner}" rx="${radius}" ry="${radius}" fill="white"/>
    </svg>`
  );

  const tmp = `${outputPath}.${process.pid}.tmp.png`;

  await sharp(inputPath)
    .resize(targetSize, targetSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toFile(tmp);

  fs.renameSync(tmp, outputPath);
  return { size: targetSize, radius, inset };
}
