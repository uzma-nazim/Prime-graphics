# Prime Graphics website (v2)

Next.js 16 (App Router, React 19) + Tailwind, redesigned Nov 2026 (black / white / yellow).
Business: custom patches (embroidered, PVC, genuine leather, chenille, sublimation) + embroidery digitizing, vector art, laser engraving designs. UK, USA, worldwide.

## Commands
- `yarn install`, `yarn build`, `yarn start`; `node scripts/check-seo.mjs` must report 0 problems.
- Do not push until the owner says "push".

## Pages (keep these URLs)
/, /embroidery-patch (all 5 patch types as sections with anchors), /services, /embroidery-digitizing, /vector-art-services,
/faq, /reviews, /about, /contact, /blog, /blog/[slug], custom 404.

## Facts (src/lib/site.ts is the only source)
- Prices: $9–12 left chest, $12–50 jacket back, $9–12 raster to vector, $14–50 digital vector. Digital files ~4 h (2 h rush).
- Never state an exact minimum quantity or production days for patches – "confirmed in the quote".
- Free digital mockup; worldwide shipping; free trial only for digitizing/vector; PayPal + cards through PayPal.
- Only number shown: 1000+ projects. Never mention years in business. No star ratings or review schema.
- Social on site: Pinterest, Facebook, Instagram only.

## SEO rules
- Title 50–60 chars ending "| Prime Graphics"; description 140–160 chars with "Free quote"; one H1; H2→H3 order.
- Every section starts with a direct 2–3 sentence answer. FAQPage schema only where the FAQs are visible.
- New photos: descriptive file names, run `node scripts/image-sizes.mjs`, unique alt text.
- Update public/llms.txt when pages or facts change.
