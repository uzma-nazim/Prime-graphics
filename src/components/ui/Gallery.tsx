'use client';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Img } from '@/lib/images';

/**
 * Photo gallery: lazy-loaded thumbnails + a full-screen viewer with zoom.
 * - Thumbnails are real <button>s (keyboard friendly); alt text is unique per photo.
 * - Viewer: ←/→ to move, Esc to close, click or Z to zoom 2×.
 * - All images go through next/image → AVIF/WebP in the right size.
 */
export default function Gallery({ images, label, cols = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4', dark = false, fit = 'contain' }: { images: Img[]; label: string; cols?: string; dark?: boolean; fit?: 'contain' | 'cover' }) {
  const [open, setOpen] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
    setZoom(false);
  };
  const close = useCallback(() => {
    setOpen(null);
    setZoom(false);
    lastFocus.current?.focus();
  }, []);
  const move = useCallback((d: number) => {
    setZoom(false);
    setOpen((i) => (i === null ? i : (i + d + images.length) % images.length));
  }, [images.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open !== null && !dlg.open) dlg.showModal();
    if (open === null && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key.toLowerCase() === 'z') setZoom((z) => !z);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, move]);

  const current = open !== null ? images[open] : null;

  return (
    <>
      <ul className={`grid gap-3 md:gap-4 ${cols}`} aria-label={label}>
        {images.map((im, i) => (
          <li key={im.src + i}>
            <button
              type="button"
              onClick={() => show(i)}
              className={`group relative block aspect-square w-full overflow-hidden rounded-2xl bg-white ring-1 ${dark ? 'ring-white/20' : 'ring-ink/10'} transition hover:ring-gold focus-visible:ring-gold`}
              aria-label={`Open larger photo: ${im.alt}`}
            >
              <Image
                src={im.src}
                alt={im.alt}
                width={im.width}
                height={im.height}
                sizes="(min-width:1024px) 22vw, (min-width:640px) 31vw, 46vw"
                className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain p-3'} transition duration-500 group-hover:scale-[1.06]`}
                loading="lazy"
              />
              <span aria-hidden="true" className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-ink/80 text-gold opacity-0 transition group-hover:opacity-100">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" /></svg>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-ink/80"
        aria-label={current ? current.alt : label}
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <p className="line-clamp-1 text-sm text-white/80">{current.alt} · {open! + 1}/{images.length}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => setZoom((z) => !z)} className="rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/20" aria-pressed={zoom}>{zoom ? 'Zoom out' : 'Zoom in'}</button>
                <button type="button" onClick={close} className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink" autoFocus>Close</button>
              </div>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="100vw"
                onClick={(e) => {
                  const r = (e.target as HTMLElement).getBoundingClientRect();
                  setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
                  setZoom((z) => !z);
                }}
                style={{ transformOrigin: origin }}
                className={`mx-auto h-full w-auto max-w-full cursor-zoom-in rounded-xl bg-white object-contain p-4 transition-transform duration-300 ${zoom ? 'scale-[2] cursor-zoom-out' : ''}`}
              />
              {images.length > 1 && (
                <>
                  <button type="button" onClick={() => move(-1)} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-2xl hover:bg-gold hover:text-ink" aria-label="Previous photo">‹</button>
                  <button type="button" onClick={() => move(1)} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-2xl hover:bg-gold hover:text-ink" aria-label="Next photo">›</button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
