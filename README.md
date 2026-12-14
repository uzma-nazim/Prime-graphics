# Prime Graphics website (v2 redesign)

Next.js 16 (App Router, React 19) + Tailwind CSS. Black / white / Prime Graphics yellow.
Live domain: https://www.theprimegraphics.com

## 1. Install and run

Requirements: Node.js 20.9 or newer, Yarn 1.

```bash
yarn install
yarn dev            # http://localhost:3000 (development)
yarn build          # production build (must finish with no errors)
yarn start          # run the production build locally
```

Check every page for SEO rules (titles, descriptions, one H1, canonicals, JSON-LD, alt text, broken links):

```bash
yarn build && yarn start      # in one terminal
node scripts/check-seo.mjs    # in another → "Problems: 0"
```

## 2. Deploy on Vercel

1. Push this branch to GitHub and import the repo in Vercel (framework: Next.js, no custom build settings).
2. **Environment variables** (Project → Settings → Environment Variables) – see `.env.example`:
   `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (required for the quote form), optional `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL`.
   For Gmail: turn on 2-step verification, create an *App password*, use `smtp.gmail.com`, port `465`.
3. **Domains** (Project → Settings → Domains): add `www.theprimegraphics.com` as the primary domain and add
   `theprimegraphics.com` set to **redirect (301) to www**. Vercel serves HTTPS only and redirects http → https automatically.
4. Deploy. On every production build `scripts/indexnow.mjs` sends all URLs to Bing (IndexNow). It never fails the build.

## 3. Where to change things

| What | File |
|---|---|
| Business facts: email, phone, address, prices, turnaround, formats, social links, payment text, the "1000+ projects" number | `src/lib/site.ts` (one place – used everywhere, incl. structured data) |
| Menu | `src/lib/nav.ts` |
| Patch categories (text, options, galleries, FAQs), comparison table, backing table | `src/content/patches.ts` |
| FAQ page (41 questions) | `src/content/faqs.ts` |
| Testimonials and review videos | `src/content/testimonials.ts` |
| Digitizing / vector / engraving galleries | `src/content/galleries.ts` |
| Page text and layout | `src/app/<page>/page.tsx` |
| Colours and fonts | `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx` |
| llms.txt (for AI assistants) | `public/llms.txt` – update it when pages or facts change |
| Social share images (1200×630) | `public/og/` – regenerate with `yarn images:og` |

### Adding or replacing photos
1. Put the file in `public/assets/...` with a descriptive, lowercase, hyphenated name (e.g. `custom-chenille-patch-varsity-letter.jpg`).
2. Run `node scripts/image-sizes.mjs` (stores width/height so there is no layout shift).
3. Add it in the right content file with `img('/assets/…', 'Descriptive alt text')`.
   Next.js serves it automatically as AVIF/WebP in the right size.

Chenille and sublimation currently have one photo each – add more to `gallery` in `src/content/patches.ts`.

### Adding a blog post
1. Copy any file in `content/blog/` and rename it – the file name is the URL (`/blog/my-new-post`).
2. Edit the front matter: `title`, `seoTitle` (with " | Prime Graphics" must be 50–60 characters), `description` (140–160 characters, ending with "Free quote"),
   `keyword`, `category`, `datePublished`, `dateModified`, `image`, `imageAlt`, `faqs`.
3. Write in Markdown. Start with a 2–3 sentence answer in bold, use `##` question headings, add 2–3 links to
   `/embroidery-patch#…` sections. Extra components: `<PostImage src alt caption />`, `<QuoteBox type="…">…</QuoteBox>`.
4. The post appears automatically on /blog, in the sitemap, related posts, table of contents and IndexNow.
   Also add it to `public/llms.txt`.

## 4. SEO / AEO built in
- Unique title (50–60 chars) and description (140–160 chars) per page via `pageMetadata()` in `src/lib/seo.ts`; self-referencing canonical, Open Graph + Twitter image (1200×630).
- One H1 per page, ordered H2/H3, breadcrumbs (visible + BreadcrumbList) on every inner page.
- JSON-LD in `src/lib/schema.ts`: ProfessionalService + WebSite (all pages), Service (each patch category with its #anchor, each service page), FAQPage (only where the same FAQs are visible), BlogPosting, VideoObject. No review/rating schema.
- `/sitemap.xml`, `/robots.txt` (Google, Bing and AI crawlers allowed; `/api/` blocked), `/manifest.webmanifest`, favicons, `/llms.txt`, IndexNow key file in `public/`.
- All text is server-rendered (FAQs use native `<details>`; no content depends on JavaScript).
- Performance: self-hosted fonts (`font-display: swap`), critical CSS inlined, `next/image` everywhere, `priority` only on the hero photo.
- Old URLs `/`, `/embroidery-patch`, `/services` are unchanged; old anchors (#gallery, #testimonials, #packages, #contact, #digitize, #vector, #engraving) still work.

## 5. Test results (local, Lighthouse mobile)
SEO 100 · Accessibility 100 · Best Practices 100 · Performance 90–100 on every page. `scripts/check-seo.mjs`: 0 problems on 19 pages and 1,200+ links/images.

## Security

See [SECURITY.md](SECURITY.md) for the go-live checklist (captcha keys, email settings, 2FA) and what was audited.
