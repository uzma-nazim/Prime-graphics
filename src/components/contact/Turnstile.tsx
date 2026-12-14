'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

// Cloudflare Turnstile captcha (free). Shows a small "I am human" check; most real people only see a tick.
// Needs NEXT_PUBLIC_TURNSTILE_SITE_KEY (public) here and TURNSTILE_SECRET_KEY on the server.
// The widget puts its token in a hidden input named "cf-turnstile-response" inside the form.

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window { turnstile?: TurnstileApi; onTurnstileLoad?: () => void }
}

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad';
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';

let loading: Promise<void> | null = null;
function loadScript() {
  if (window.turnstile) return Promise.resolve();
  if (!loading) {
    loading = new Promise<void>((resolve) => {
      window.onTurnstileLoad = () => resolve();
      const s = document.createElement('script');
      s.src = SRC;
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    });
  }
  return loading;
}

export type TurnstileHandle = { reset: () => void };

const Turnstile = forwardRef<TurnstileHandle>(function Turnstile(_, ref) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);

  useImperativeHandle(ref, () => ({ reset: () => { if (id.current && window.turnstile) window.turnstile.reset(id.current); } }), []);

  useEffect(() => {
    if (!turnstileSiteKey) return;
    let cancelled = false;
    loadScript().then(() => {
      if (cancelled || !box.current || !window.turnstile || id.current) return;
      id.current = window.turnstile.render(box.current, { sitekey: turnstileSiteKey, theme: 'light', action: 'quote' });
    });
    return () => {
      cancelled = true;
      if (id.current && window.turnstile) window.turnstile.remove(id.current);
      id.current = null;
    };
  }, []);

  if (!turnstileSiteKey) return null;
  return <div ref={box} className="min-h-[65px]" aria-label="Spam check" />;
});

export default Turnstile;
