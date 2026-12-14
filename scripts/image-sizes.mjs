// Reads every photo in /public/assets and writes its width/height to src/lib/image-sizes.json.
// next/image needs the real size to reserve space (no layout shift / CLS).
// Run after adding new photos:  node scripts/image-sizes.mjs
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import sharp from 'sharp';

const root = 'public';
const out = {};
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(png|jpe?g|webp|avif)$/i.test(f)) out['/' + relative(root, p)] = p;
  }
};
walk(join(root, 'assets'));
walk(join(root, 'og'));
const sizes = {};
for (const [url, file] of Object.entries(out)) {
  const m = await sharp(file).metadata();
  sizes[url] = [m.width, m.height];
}
writeFileSync('src/lib/image-sizes.json', JSON.stringify(sizes, null, 0));
console.log(`Saved sizes for ${Object.keys(sizes).length} images`);
