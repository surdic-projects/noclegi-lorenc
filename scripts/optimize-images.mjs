// Writes the image variants that src/lib/image-loader.ts points at:
// a WebP per width in src/lib/image-config.json, plus a 1200×630 JPEG share
// image, for every photo in public/photos. Output goes to public/_img/photos
// (git-ignored). Runs before `next build`; unchanged photos are skipped.
import { mkdir, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(await readFile(path.join(root, "src/lib/image-config.json"), "utf8"));
const SOURCE = path.join(root, "public/photos");
const OUTPUT = path.join(root, "public/_img/photos");
const maxWidth = Math.max(...config.widths);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield full;
  }
}

async function isFresh(target, sourceTime) {
  try {
    return (await stat(target)).mtimeMs >= sourceTime;
  } catch {
    return false;
  }
}

async function optimize(file) {
  const stem = path.join(OUTPUT, path.relative(SOURCE, file)).replace(/\.(jpe?g|png)$/i, "");
  const targets = [...config.widths.map((w) => ({ w, out: `${stem}-${w}.webp` })), { og: true, out: `${stem}-og.jpg` }];
  const sourceTime = (await stat(file)).mtimeMs;
  const fresh = await Promise.all(targets.map((t) => isFresh(t.out, sourceTime)));
  if (fresh.every(Boolean)) return false;

  await mkdir(path.dirname(stem), { recursive: true });
  // Decode once (EXIF-rotated, capped at the largest width) and derive every variant from it.
  const { data, info } = await sharp(file)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const raw = { raw: { width: info.width, height: info.height, channels: info.channels } };

  await Promise.all(
    targets.map((t) =>
      t.og
        ? sharp(data, raw)
            .resize(config.og.width, config.og.height, { fit: "cover", position: sharp.strategy.attention })
            .jpeg({ quality: config.og.quality, mozjpeg: true })
            .toFile(t.out)
        : sharp(data, raw)
            .resize({ width: t.w, withoutEnlargement: true })
            .webp({ quality: config.quality })
            .toFile(t.out),
    ),
  );
  return true;
}

const started = Date.now();
const files = [];
for await (const file of walk(SOURCE)) files.push(file);

let written = 0;
const queue = [...files];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      if (await optimize(file)) written++;
    }
  }),
);
console.log(`images: ${written} of ${files.length} photos optimized in ${((Date.now() - started) / 1000).toFixed(1)}s`);
