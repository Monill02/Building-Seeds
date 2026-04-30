/**
 * Keeps public/raster in sync with ./raster so PNGs load under Vite + Vercel.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const fromDir = path.join(root, "raster");
const toDir = path.join(root, "public", "raster");

if (!fs.existsSync(fromDir)) {
  console.warn("sync-raster: no ./raster folder — skipping");
  process.exit(0);
}

fs.mkdirSync(toDir, { recursive: true });
let n = 0;
const ok = (name) => /\.(png|jpe?g|webp)$/i.test(name);
for (const name of fs.readdirSync(fromDir)) {
  if (!ok(name)) continue;
  fs.copyFileSync(path.join(fromDir, name), path.join(toDir, name));
  n++;
}
console.log(`sync-raster: copied ${n} image(s) → public/raster/`);
