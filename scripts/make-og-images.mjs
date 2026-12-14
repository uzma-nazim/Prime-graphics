// Makes the 1200×630 social sharing images (Open Graph / Twitter) in /public/og from our own patch photos.
// Run: yarn images:og   (then: node scripts/image-sizes.mjs)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public/og', { recursive: true });
const A = 'public/assets';
const pages = [
  { file: 'prime-graphics-custom-patches', title: ['Custom Patches &', 'Embroidery Digitizing'], sub: 'UK · USA · Worldwide — free mockup & quote', photo: `${A}/embroideryPatch/pvc/custom-pvc-patch-camping-moon-on-wood.jpg` },
  { file: 'custom-patches', title: ['Custom Patches'], sub: 'Embroidered · PVC · Leather · Chenille · Sublimation', photo: `${A}/embroideryPatch/patches/custom-embroidered-santa-skull-patch.jpg` },
  { file: 'services', title: ['Digitizing, Vector Art', '& Engraving Designs'], sub: 'Production-ready files in about 4 hours', photo: `${A}/services/digitize.png` },
  { file: 'embroidery-digitizing', title: ['Embroidery', 'Digitizing Services'], sub: 'From $9 · DST, EMB & more · 4-hour turnaround', photo: `${A}/embroidery-digitizing-sample-1.png` },
  { file: 'vector-art-services', title: ['Vector Art Services'], sub: 'From $9 · AI, EPS, SVG, PDF, PNG', photo: `${A}/vector/vector-art-sample-1.png` },
  { file: 'faq', title: ['Custom Patches FAQ'], sub: 'Patch types, backings, ordering, artwork & shipping', photo: `${A}/embroideryPatch/leather/custom-leather-patch-5.png` },
  { file: 'reviews', title: ['Prime Graphics', 'Client Reviews'], sub: 'Videos and testimonials from real clients', photo: `${A}/review/posters/brian-review-video-poster.jpg` },
  { file: 'about', title: ['About', 'Prime Graphics'], sub: 'Custom patch maker & embroidery design studio', photo: `${A}/about.png` },
  { file: 'contact', title: ['Get a Free Quote'], sub: 'Free digital mockup before production', photo: `${A}/embroideryPatch/chenille/custom-chenille-patch-be-the-best.jpg` },
  { file: 'website-design', title: ['Website Design'], sub: 'Custom websites & redesigns for small businesses', photo: `${A}/websites/405-overhead-garage-door-website-home.jpg` },
  { file: 'blog', title: ['The Prime Graphics', 'Patch Blog'], sub: 'Guides to custom patches, backings & digitizing', photo: `${A}/embroideryPatch/sublimation/custom-sublimation-patch-mountain-landscape.png` },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
for (const p of pages) {
  const photo = await sharp(p.photo).resize(470, 470, { fit: 'cover' }).png().toBuffer();
  const logo = await sharp(`${A}/logo.png`).resize(84, 84).png().toBuffer();
  const fs = Math.min(64, Math.floor(570 / (Math.max(...p.title.map((t) => t.length)) * 0.64)));
  const subFs = Math.min(26, Math.floor(570 / (p.sub.length * 0.56)));
  const lines = p.title.map((t, i) => `<text x="64" y="${250 + i * (fs + 12)}" font-family="DejaVu Sans" font-weight="bold" font-size="${fs}" fill="${i === p.title.length - 1 ? '#FFC700' : '#FFFFFF'}">${esc(t)}</text>`).join('');
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#0B0B0B"/>
    <rect x="672" y="66" width="498" height="498" rx="40" fill="#1E1E1E"/>
    <rect x="684" y="78" width="474" height="474" rx="32" fill="none" stroke="#FFC700" stroke-width="3" stroke-dasharray="12 9"/>
    <text x="164" y="116" font-family="DejaVu Sans" font-weight="bold" font-size="30" fill="#FFFFFF">Prime Graphics</text>
    ${lines}
    <text x="64" y="${250 + p.title.length * (fs + 12) + 14}" font-family="DejaVu Sans" font-size="${subFs}" fill="#CFCFCF">${esc(p.sub)}</text>
    <rect x="64" y="520" width="330" height="56" rx="28" fill="#FFC700"/>
    <text x="229" y="556" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="21" fill="#0B0B0B">theprimegraphics.com</text>
  </svg>`;
  const rounded = await sharp(photo).composite([{ input: Buffer.from('<svg width="470" height="470"><rect width="470" height="470" rx="30" fill="#fff"/></svg>'), blend: 'dest-in' }]).png().toBuffer();
  await sharp(Buffer.from(svg))
    .composite([{ input: rounded, left: 686, top: 80 }, { input: logo, left: 64, top: 66 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og/${p.file}.jpg`);
  console.log('og', p.file);
}
