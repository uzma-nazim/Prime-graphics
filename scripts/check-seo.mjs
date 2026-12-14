// Checks every page of a running site (default http://localhost:3000) for the SEO rules:
// title 50–60 chars ending "| Prime Graphics", description 140–160 chars with "Free quote",
// exactly one <h1>, heading order, self-canonical, OG/Twitter image, valid JSON-LD, image alt text,
// unique titles/descriptions/H1s, and that every internal link and image returns 200.
// Usage: yarn build && yarn start   then   node scripts/check-seo.mjs [baseUrl]
const BASE = process.argv[2] || 'http://localhost:3000';
const SITE = 'https://www.theprimegraphics.com';
const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
const seen = { title: new Map(), desc: new Map(), h1: new Map() };
const links = new Set();
let problems = 0;
const bad = (u, msg) => { problems++; console.log(`✗ ${u}: ${msg}`); };
const pick = (html, re) => (html.match(re) || [])[1];
const decode = (s = '') => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const path of urls) {
  const res = await fetch(BASE + (path || '/'));
  const html = await res.text();
  const p = path || '/';
  if (res.status !== 200) bad(p, `status ${res.status}`);
  const title = decode(pick(html, /<title>([^<]*)<\/title>/));
  const desc = decode(pick(html, /<meta name="description" content="([^"]*)"/));
  const canon = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
  if (!title || title.length < 50 || title.length > 60 || !title.endsWith('| Prime Graphics')) bad(p, `title (${title?.length}): ${title}`);
  if (!desc || desc.length < 140 || desc.length > 160 || !/free quote/i.test(desc)) bad(p, `description (${desc?.length}): ${desc}`);
  if (h1s.length !== 1) bad(p, `${h1s.length} <h1> tags`);
  const expected = p === '/' ? SITE : SITE + p;
  if (canon !== expected) bad(p, `canonical ${canon} ≠ ${expected}`);
  if (!/property="og:image" content="[^"]+"/.test(html) || !/name="twitter:image"/.test(html)) bad(p, 'missing OG/Twitter image');
  if (!/<html lang="en-GB"/.test(html)) bad(p, 'html lang');
  // heading order: never skip a level going down (h2 → h4)
  let last = 1;
  for (const m of html.matchAll(/<h([1-6])[\s>]/g)) { const l = +m[1]; if (l > last + 1) bad(p, `heading jumps h${last} → h${l}`); last = l; }
  // JSON-LD parses
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { bad(p, 'invalid JSON-LD'); } }
  // images need alt
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) bad(p, `img without alt: ${m[0].slice(0, 80)}`);
  for (const [k, v] of [['title', title], ['desc', desc], ['h1', h1s[0]?.[0].replace(/<[^>]+>/g, '')]]) {
    if (seen[k].has(v)) bad(p, `duplicate ${k} with ${seen[k].get(v)}`); else seen[k].set(v, p);
  }
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) if (!m[1].startsWith('/_next/image')) links.add(m[1]);
  for (const m of html.matchAll(/(?:srcSet|srcset)="([^"]+)"/g)) m[1].split(',').forEach((s) => links.add(decode(s.trim().split(' ')[0])));
  console.log(`✓ ${p}  [${title.length}] ${title}`);
}
for (const l of links) {
  const r = await fetch(BASE + l, { method: 'GET', redirect: 'manual' });
  if (r.status !== 200) bad(l, `link/image returns ${r.status}`);
}
console.log(`\nChecked ${urls.length} pages and ${links.size} internal links/images. Problems: ${problems}`);
process.exit(problems ? 1 : 0);
