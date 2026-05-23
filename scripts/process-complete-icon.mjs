import path from "path";
import { fileURLToPath } from "url";
import { processRoundedIcon } from "./lib/rounded-icon.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const src = path.join(root, "public/images/complete-cat-source.png");
const dest = path.join(root, "public/images/complete-cat.png");

const result = await processRoundedIcon(src, dest, { size: 512 });
console.log(`Processed ${dest} (r=${result.radius})`);
