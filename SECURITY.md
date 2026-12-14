# Security & go-live checklist (for the developer)

This site was audited on 11 December 2026. Everything below "Already done" is in the code.
Please complete **every item under "You must do"** before and right after going live.

## You must do

### 1. Environment variables (Vercel → Project → Settings → Environment Variables)
Never put these in the code or in GitHub. `.env` files are already git-ignored.

| Variable | What to put |
|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Mail account that sends the form emails. Use an **app password**, not the normal mailbox password. |
| `QUOTE_TO_EMAIL` | `teamsupport@theprimegraphics.com` (this is also the default in `src/lib/site.ts`) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile **site key** |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile **secret key** (mark as *Sensitive* in Vercel) |

**Captcha keys (free):** Cloudflare dashboard → Turnstile → Add widget → hostname `theprimegraphics.com` (and `www.theprimegraphics.com`) → widget mode *Managed* → copy both keys.
Without both keys the captcha is switched off (the other spam checks still run) and a warning is logged.

After deploying, send one real test from `/contact` and confirm it arrives at teamsupport@theprimegraphics.com.

### 2. Accounts
- Turn on **two-factor authentication (2FA)** on GitHub, Vercel, Cloudflare, the domain registrar and the mailbox.
- Give access only to people who need it; remove old developers.
- GitHub: protect the main branch (no force-push, pull requests required).

### 3. Domain & hosting
- HTTPS only (Vercel does this). HSTS is already sent.
- Turn on Vercel **Attack Challenge Mode / Firewall** if the site is ever flooded.
- Keep dependencies updated: run `npm audit` monthly and update Next.js patch releases.

### 4. After going live
- Submit `https://www.theprimegraphics.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Check the security headers at securityheaders.com (expected grade A).

## Already done in the code

**Framework**
- Upgraded to **Next.js 16.5.1 + React 19** (Next.js 14 had unpatched critical advisories, incl. image-optimizer RCE/DoS). `npm audit --omit=dev`: 0 critical, 0 high.
- Upgraded `nodemailer` (unintended-domain advisory), `next-mdx-remote` 6 (blocks JS in MDX by default), `sharp`.
- Remaining: 3 *moderate* advisories in `critters` (build-time CSS inlining only, never touches visitor input).

**Security headers** (`next.config.mjs`)
- Content-Security-Policy (production): only our own files + Google Analytics + Cloudflare Turnstile; no plugins, no framing by other sites, forms can only post to us.
- Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, Cross-Origin-Opener-Policy.
- `/api/*`: `no-store` + `noindex`. `X-Powered-By` removed.

**Quote form** (`src/app/api/quote/route.ts`) — tested with real requests
1. Rejects posts from other websites or scripts (Origin must match the site).
2. Request size limit (5 MB) and artwork limit (4 MB).
3. Rate limit: 5 requests per IP per 10 minutes (per server instance).
4. Hidden honeypot field + "filled in under 3 seconds" check (bots get a fake success).
5. **Cloudflare Turnstile captcha** verified on the server.
6. Required fields and email format validated.
7. File-type allowlist: PNG, JPG, GIF, WebP, SVG, PDF, AI, EPS, PSD, TIFF.
8. Email header injection blocked (line breaks stripped; reply-to set as a structured address).
9. HTML in the email is escaped.

**Other**
- No secrets in the code or git history (scanned).
- JSON-LD is escaped so it can never break out of its script tag.
- External links use `rel="noopener noreferrer"`.

## About content copying
Anything shown publicly on a website (text, photos) can be copied by a person; no website can fully stop that.
What protects you: original photos of your own work, the © notice in the footer, the dated pages in the sitemap
(Google sees you published first), and filing a takedown (DMCA) request if someone copies a page.
AI and search bots are deliberately **allowed** in `robots.txt`, because being read by Google, ChatGPT, Claude and Perplexity is how the site gets recommended.
