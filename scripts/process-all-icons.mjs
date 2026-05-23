import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { processRoundedIcon } from "./lib/rounded-icon.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const images = path.join(root, "public/images");

/** 스프라이트 분할 없이 단일 PNG만 재처리할 때 사용 */
const singles = [
  { name: "calendar-cat.png", size: 512 },
  { name: "complete-cat.png", size: 512, src: "complete-cat-source.png" },
];

console.log("Processing standalone icons…");

for (const { name, size, src } of singles) {
  const input = path.join(images, src ?? name);
  const output = path.join(images, name);
  if (!fs.existsSync(input)) {
    console.log(`  skip ${name}`);
    continue;
  }
  const result = await processRoundedIcon(input, output, { size });
  console.log(`  ${name} (r=${result.radius})`);
}

console.log("Done. (스프라이트 아이콘은 npm run icons:split 사용)");
