// Makes the smaller copies of each project screenshot that phones and tablets load.
// Runs before `npm run dev` and `npm run build`; skips copies that are already up to date.
import { readdir, stat } from "node:fs/promises";
import sharp from "sharp";

const DIR = "public/projects";
const WIDTHS = [480, 960]; // keep in step with VARIANTS in src/components/Collage.tsx

const modified = (path) => stat(path).then((s) => s.mtimeMs, () => 0);

for (const file of await readdir(DIR)) {
  if (!file.endsWith(".webp") || /-\d+w\.webp$/.test(file)) continue;
  const source = `${DIR}/${file}`;
  for (const width of WIDTHS) {
    const target = source.replace(/\.webp$/, `-${width}w.webp`);
    if ((await modified(target)) >= (await modified(source))) continue;
    await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(target);
    console.log("made", target);
  }
}
