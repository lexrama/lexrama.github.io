#!/usr/bin/env node
// Builds web-sized copies of the photos listed in src/data/photos.json.
//
//   originals:  photos-src/<collection>/<file>          (not deployed)
//   output:     public/images/photos/<collection>/<name>.jpg      (2000px long edge)
//               public/images/photos/<collection>/<name>-sm.jpg   (900px long edge)
//
// Also writes each photo's real width/height back into photos.json.
// Uses macOS `sips`, so no extra dependencies. Run: npm run photos

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const MANIFEST = join(ROOT, "src/data/photos.json");
const SRC = join(ROOT, "photos-src");
const OUT = join(ROOT, "public/images/photos");
const SIZES = { "": 2000, "-sm": 900 };
const QUALITY = 72;

const dims = (file) => {
  const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file], { encoding: "utf8" });
  return {
    width: Number(out.match(/pixelWidth: (\d+)/)[1]),
    height: Number(out.match(/pixelHeight: (\d+)/)[1]),
  };
};

const isFresh = (out, src) => existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;

const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
let built = 0;

for (const photo of manifest) {
  const src = join(SRC, photo.collection, photo.file);
  if (!existsSync(src)) throw new Error(`Missing original: ${src}`);

  const name = basename(photo.file, extname(photo.file));
  mkdirSync(join(OUT, photo.collection), { recursive: true });
  const original = dims(src);
  const longEdge = Math.max(original.width, original.height);

  for (const [suffix, max] of Object.entries(SIZES)) {
    const out = join(OUT, photo.collection, `${name}${suffix}.jpg`);
    if (isFresh(out, src)) continue;
    execFileSync("sips", [
      "-Z", String(Math.min(max, longEdge)), // never upscale
      "-s", "format", "jpeg",
      "-s", "formatOptions", String(QUALITY),
      src, "--out", out,
    ], { stdio: "ignore" });
    built++;
  }

  Object.assign(photo, dims(join(OUT, photo.collection, `${name}.jpg`)));
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");

// Point out originals that aren't on the site.
const listed = new Set(manifest.map((p) => `${p.collection}/${p.file}`));
for (const collection of readdirSync(SRC)) {
  if (!statSync(join(SRC, collection)).isDirectory()) continue;
  for (const file of readdirSync(join(SRC, collection))) {
    if (!file.startsWith(".") && !listed.has(`${collection}/${file}`)) {
      console.log(`not in photos.json: ${collection}/${file}`);
    }
  }
}

console.log(`${manifest.length} photos, ${built} images built`);
