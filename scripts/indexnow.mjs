// Tells Bing (and other IndexNow search engines) about every URL in the sitemap.
// Runs automatically after `yarn build` on Vercel production builds, or by hand: node scripts/indexnow.mjs --force
import { readFileSync, readdirSync } from 'node:fs';

const force = process.argv.includes('--force');
if (!force && process.env.VERCEL_ENV !== 'production') {
  console.log('IndexNow: skipped (only runs on Vercel production builds; use --force to run by hand).');
  process.exit(0);
}
const SITE = 'https://www.theprimegraphics.com';
const key = readFileSync('src/lib/indexnow.ts', 'utf8').match(/INDEXNOW_KEY = '([a-f0-9]+)'/)[1];
const pages = ['/', '/embroidery-patch', '/services', '/embroidery-digitizing', '/vector-art-services', '/website-design', '/faq', '/reviews', '/about', '/contact', '/blog'];
const posts = readdirSync('content/blog').filter((f) => f.endsWith('.mdx')).map((f) => `/blog/${f.replace('.mdx', '')}`);
const urlList = [...pages, ...posts].map((p) => (p === '/' ? SITE : SITE + p));
try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'www.theprimegraphics.com', key, keyLocation: `${SITE}/${key}.txt`, urlList }),
  });
  console.log(`IndexNow: sent ${urlList.length} URLs → HTTP ${res.status}`);
} catch (e) {
  console.log('IndexNow: could not reach the API (this never fails the build).', e.message);
}
