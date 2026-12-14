'use client';
import { useEffect, useRef, useState } from 'react';
import { backings, business, packages, patchTypes } from '@/lib/site';
import Turnstile, { turnstileSiteKey, type TurnstileHandle } from './Turnstile';

const serviceOptions = [
  ...patchTypes.map((p) => p.formValue),
  'Silicone patches',
  ...packages.map((p) => p.name),
  'Laser engraving design',
  'Graphic design',
  'Website design',
  'Not sure yet / other',
];
const MAX_MB = 4; // Vercel accepts up to ~4.5 MB per request; larger files can be emailed.

const input = 'mt-1.5 block w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-400 focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold';
const label = 'block text-sm font-semibold text-ink';

/**
 * Full quote / contact form. Fields can be pre-filled from the URL, e.g.
 * /contact?type=PVC%20(rubber)%20patches&size=3%20x%203%20in&quantity=100&backing=Velcro%20(hook%20and%20loop)
 * (used by the quote buttons). Sends to /api/quote.
 */
export default function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [values, setValues] = useState({ type: '', size: '', quantity: '', backing: '', message: '' });
  const [fileName, setFileName] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const captcha = useRef<TurnstileHandle>(null);
  // When the visitor first touched the form. Bots that submit instantly are ignored by the server.
  const startedAt = useRef<number | null>(null);
  const markStart = () => { if (startedAt.current === null) startedAt.current = Date.now(); };

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const type = p.get('type') ?? '';
    // Pre-fill from the link the visitor clicked (?type=...). The URL is only readable after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValues({
      type: serviceOptions.includes(type) ? type : type ? 'Not sure yet / other' : '',
      size: p.get('size') ?? '',
      quantity: p.get('quantity') ?? '',
      backing: [...backings, 'No backing'].includes(p.get('backing') ?? '') ? (p.get('backing') as string) : '',
      message: p.get('message') ?? (type && !serviceOptions.includes(type) ? `I am interested in: ${type}` : ''),
    });
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set('elapsed_ms', String(startedAt.current ? Date.now() - startedAt.current : 0));
    if (turnstileSiteKey && !data.get('cf-turnstile-response')) {
      setStatus('error');
      setError('Please complete the quick "I am human" check above the button.');
      return;
    }
    const file = data.get('artwork');
    if (file instanceof File && file.size > MAX_MB * 1024 * 1024) {
      setStatus('error');
      setError(`Your file is larger than ${MAX_MB} MB. Please send the form without it and email the file to ${business.email}.`);
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/quote', { method: 'POST', body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setStatus('sent');
      form.reset();
      startedAt.current = null;
      setFileName('');
      window.scrollTo({ top: (formRef.current?.offsetTop ?? 0) - 120, behavior: 'smooth' });
    } catch (err) {
      captcha.current?.reset();
      setStatus('error');
      setError(`${(err as Error).message} You can also email us at ${business.email} or call ${business.phone}.`);
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-3xl bg-ink p-8 text-white">
        <p className="font-display text-3xl font-extrabold text-gold">Thank you! Your request is on its way.</p>
        <p className="mt-3 text-white/80">We will reply by email with your free mockup and quote as soon as possible. If it is urgent, call us on <a href={business.phoneHref} className="font-semibold text-gold">{business.phone}</a>.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-ghost-light mt-6">Send another request</button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={markStart} onPointerDown={markStart} className="grid gap-5 rounded-3xl bg-white p-6 ring-1 ring-ink/10 md:grid-cols-2 md:p-8" encType="multipart/form-data" noValidate={false}>
      <div>
        <label htmlFor="q-name" className={label}>Name *</label>
        <input id="q-name" name="name" required autoComplete="name" className={input} />
      </div>
      <div>
        <label htmlFor="q-email" className={label}>Email *</label>
        <input id="q-email" name="email" type="email" required autoComplete="email" className={input} />
      </div>
      <div>
        <label htmlFor="q-phone" className={label}>Phone</label>
        <input id="q-phone" name="phone" type="tel" autoComplete="tel" className={input} />
      </div>
      <div>
        <label htmlFor="q-type" className={label}>Patch type or service *</label>
        <select id="q-type" name="type" required value={values.type} onChange={(e) => setValues((v) => ({ ...v, type: e.target.value }))} className={input}>
          <option value="" disabled>Choose one…</option>
          <optgroup label="Custom patches">{patchTypes.map((p) => <option key={p.id}>{p.formValue}</option>)}<option>Silicone patches</option></optgroup>
          <optgroup label="Digitizing and vector art">{packages.map((p) => <option key={p.id}>{p.name}</option>)}</optgroup>
          <optgroup label="Other"><option>Graphic design</option><option>Laser engraving design</option><option>Website design</option><option>Not sure yet / other</option></optgroup>
        </select>
      </div>
      <div>
        <label htmlFor="q-size" className={label}>Size</label>
        <input id="q-size" name="size" placeholder='e.g. 3 x 3 in or 8 x 8 cm' value={values.size} onChange={(e) => setValues((v) => ({ ...v, size: e.target.value }))} className={input} />
      </div>
      <div>
        <label htmlFor="q-qty" className={label}>Quantity</label>
        <input id="q-qty" name="quantity" inputMode="numeric" placeholder="e.g. 100" value={values.quantity} onChange={(e) => setValues((v) => ({ ...v, quantity: e.target.value }))} className={input} />
      </div>
      <div>
        <label htmlFor="q-backing" className={label}>Backing</label>
        <select id="q-backing" name="backing" value={values.backing} onChange={(e) => setValues((v) => ({ ...v, backing: e.target.value }))} className={input}>
          <option value="">Not sure / recommend one</option>
          {backings.map((b) => <option key={b}>{b}</option>)}
          <option>No backing</option>
        </select>
      </div>
      <div>
        <span className={label} id="q-art-label">Artwork upload</span>
        <label className="mt-1.5 flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-dashed border-ink/20 px-4 py-2.5 hover:border-ink focus-within:ring-2 focus-within:ring-gold">
          <span className="truncate text-sm text-ink-500">{fileName || `Logo or image, max ${MAX_MB} MB`}</span>
          <span className="shrink-0 rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-white">Browse</span>
          <input name="artwork" type="file" aria-labelledby="q-art-label" accept=".png,.jpg,.jpeg,.svg,.pdf,.ai,.eps,.psd,.webp,.gif,.tif,.tiff" className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
        </label>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="q-msg" className={label}>Message</label>
        <textarea id="q-msg" name="message" rows={5} placeholder="Colours, deadline, where the patch will go, anything else we should know…" value={values.message} onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))} className={input} />
      </div>
      {/* Spam trap: humans never see or fill this field. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="q-company">Company website</label>
        <input id="q-company" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="md:col-span-2">
        <div className="mb-4"><Turnstile ref={captcha} /></div>
        {status === 'error' && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-800">{error}</p>}
        <button type="submit" disabled={status === 'sending'} className="btn-gold w-full disabled:opacity-60 md:w-auto">{status === 'sending' ? 'Sending…' : 'Send my free quote request'}</button>
        <p className="mt-3 text-sm text-ink-500">We use your details only to reply to your request. Free digital mockup before production.</p>
      </div>
    </form>
  );
}
