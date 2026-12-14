// Receives the quote form and emails it to Prime Graphics (with the artwork attached).
// Settings (add them in Vercel → Project → Settings → Environment Variables):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS   e.g. smtp.gmail.com, 465, your Gmail, a Gmail "App password"
//   QUOTE_TO_EMAIL (optional, defaults to business.formEmail = teamsupport@theprimegraphics.com), QUOTE_FROM_EMAIL (optional, defaults to SMTP_USER)
//   NEXT_PUBLIC_TURNSTILE_SITE_KEY + TURNSTILE_SECRET_KEY   Cloudflare Turnstile captcha (free) — see SECURITY.md
//
// Spam and abuse protection, in order: same-site origin check, size limit, rate limit per IP, hidden honeypot field,
// "filled too fast" check, Cloudflare Turnstile captcha, field validation, file-type allowlist, header-safe values.
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { business } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_FILE = 4 * 1024 * 1024;
const MAX_BODY = 5 * 1024 * 1024;
const MIN_FILL_MS = 3000; // real people take longer than 3 seconds to fill the form
const ALLOWED_FILES = /\.(png|jpe?g|gif|webp|svg|pdf|ai|eps|psd|tiff?)$/i;
const recent = new Map<string, number[]>(); // very small rate limit per IP (best effort)

const clean = (v: FormDataEntryValue | null, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
/** One-line values: no line breaks or control characters, so nothing can be injected into email headers. */
const line = (v: FormDataEntryValue | null, max = 200) => clean(v, max).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

/** Only accept posts sent by our own pages (blocks other websites and most scripts posting to the API). */
function sameSite(req: Request) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function captchaOk(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') console.warn('Quote form: TURNSTILE_SECRET_KEY is not set, captcha is OFF.');
    return true;
  }
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(8000) });
    const j = (await r.json()) as { success?: boolean };
    return j.success === true;
  } catch (e) {
    console.error('Quote form: captcha check failed', e);
    return false;
  }
}
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export async function POST(req: Request) {
  if (!sameSite(req)) return NextResponse.json({ error: 'Please send the form from our website.' }, { status: 403 });
  if (Number(req.headers.get('content-length') || 0) > MAX_BODY) return NextResponse.json({ error: 'The request is too large. Please keep files under 4 MB.' }, { status: 413 });
  const ip = req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (hits.length >= 5) return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  recent.set(ip, [...hits, now]);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: 'The form could not be read.' }, { status: 400 });
  }

  // Bots fill the hidden field or submit instantly; pretend success so they move on.
  if (clean(form.get('company_website'))) return NextResponse.json({ ok: true });
  if (Number(clean(form.get('elapsed_ms'), 20) || 0) < MIN_FILL_MS) return NextResponse.json({ ok: true });

  if (!(await captchaOk(clean(form.get('cf-turnstile-response'), 2048), ip))) {
    return NextResponse.json({ error: 'The spam check did not pass. Please tick the "I am human" box and try again.' }, { status: 400 });
  }

  const fields = {
    name: line(form.get('name'), 120),
    email: line(form.get('email'), 200),
    phone: line(form.get('phone'), 60),
    type: line(form.get('type'), 120),
    size: line(form.get('size'), 120),
    quantity: line(form.get('quantity'), 60),
    backing: line(form.get('backing'), 120),
    message: clean(form.get('message'), 5000),
  };
  if (!fields.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || !fields.type) {
    return NextResponse.json({ error: 'Please add your name, a valid email and the patch type or service.' }, { status: 400 });
  }

  const art = form.get('artwork');
  const attachments: { filename: string; content: Buffer }[] = [];
  if (art instanceof File && art.size > 0) {
    if (art.size > MAX_FILE) return NextResponse.json({ error: 'The artwork file is larger than 4 MB.' }, { status: 413 });
    if (!ALLOWED_FILES.test(art.name)) return NextResponse.json({ error: 'Please upload an image or design file (PNG, JPG, SVG, PDF, AI, EPS, PSD).' }, { status: 415 });
    attachments.push({ filename: art.name.replace(/[^\w.\- ]/g, '_').slice(0, 120), content: Buffer.from(await art.arrayBuffer()) });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Quote form: SMTP settings are missing.');
    return NextResponse.json({ error: 'Our form is being set up and could not send your request.' }, { status: 503 });
  }

  const rows = Object.entries(fields).map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:bold">${k}</td><td style="padding:6px 12px">${esc(v || '–').replace(/\n/g, '<br>')}</td></tr>`).join('');
  try {
    const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT || 465), secure: Number(SMTP_PORT || 465) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
    await transport.sendMail({
      from: `"Prime Graphics website" <${QUOTE_FROM_EMAIL || SMTP_USER}>`,
      to: QUOTE_TO_EMAIL || business.formEmail,
      replyTo: { name: fields.name.replace(/["<>]/g, ''), address: fields.email },
      subject: `New quote request: ${fields.type} – ${fields.name}`,
      text: Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<h2>New quote request</h2><table>${rows}</table>`,
      attachments,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Quote form: email failed', e);
    return NextResponse.json({ error: 'Sorry, your request could not be sent.' }, { status: 502 });
  }
}
