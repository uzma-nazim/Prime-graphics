'use client';
// Home hero: the 3 slides from the old website (custom patches, digitizing/vector, engraving).
// Simple horizontal slider: the whole slide (photo, text and three real patch photos) slides in from the
// right when you go forward and from the left when you go back. Prev/next, dots, pause, swipe on phones;
// autoplay stops on hover/focus and is off for reduced motion.
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

type Pic = { src: string; width: number; height: number; fit?: 'cover' | 'contain' };

export type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  text: string;
  bg: { src: string; width: number; height: number };
  /** Three real photos: centre, left, right. */
  cards: [Pic, Pic, Pic];
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

const points = ['Customized solutions', 'Quick turnaround', 'Exceptional customer service', 'Free digital mockup'];
const DURATION = 7000;


const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeReduce = (cb: () => void) => {
  const q = window.matchMedia(REDUCE_QUERY);
  q.addEventListener('change', cb);
  return () => q.removeEventListener('change', cb);
};
const getReduce = () => window.matchMedia(REDUCE_QUERY).matches;

export default function HeroSlider({ slides, blob }: { slides: Slide[]; blob: string }) {
  const [state, setState] = useState({ i: 0, prev: -1, dir: 1 });
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const reduce = useSyncExternalStore(subscribeReduce, getReduce, () => false);
  const touchX = useRef<number | null>(null);
  // Which patch card is in the centre of the active slide. Cards slide round every few seconds or on click.
  const [rot, setRot] = useState(0);
  const { i, prev, dir } = state;

  const go = useCallback((n: number, d?: number) => {
    setState((st) => {
      const next = (n + slides.length) % slides.length;
      if (next === st.i) return st;
      return { i: next, prev: st.i, dir: d ?? (n > st.i ? 1 : -1) };
    });
    setRot(0); // every new slide starts with its first card in front
  }, [slides.length]);

  // Autoplay (never for reduced motion, and paused on hover / keyboard focus / pause button)
  useEffect(() => {
    if (reduce || paused || hover) return;
    const t = setTimeout(() => go(i + 1, 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, hover, reduce, go]);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setRot((r) => (r + 1) % 3), 3600);
    return () => clearInterval(t);
  }, [i, reduce, paused]);

  // The card that moves to the front changes layer halfway through its slide, so nothing pops.
  const withLayer = (st: React.CSSProperties, z: number): React.CSSProperties => ({
    ...st,
    zIndex: z,
    transition: [st.transition, reduce ? '' : 'z-index 0s linear 650ms'].filter(Boolean).join(', ') || undefined,
  });

  const s = slides[i];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Prime Graphics highlights"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1, dx < 0 ? 1 : -1);
      }}
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      {/* All slides sit in the same grid cell; only their horizontal position changes. */}
      <div className="grid">
        {slides.map((sl, n) => {
          const active = n === i;
          const leaving = n === prev;
          const x = active ? '0%' : leaving ? `${-dir * 100}%` : `${dir * 100}%`;
          const moving = !reduce && (active || leaving);
          const Title = n === 0 ? 'h1' : 'p';
          // Inside the slide, text lines and patch cards trail behind the photo and arrive one after another.
          const side = active ? 0 : leaving ? -dir : dir;
          const enter = (k: number, dist = 90): React.CSSProperties => reduce ? {} : {
            transform: `translate3d(${side * dist}px,0,0)`,
            opacity: active ? 1 : 0,
            transition: `transform 900ms cubic-bezier(.2,.8,.2,1) ${active && prev !== -1 ? 250 + k * 90 : 0}ms, opacity 600ms ease ${active && prev !== -1 ? 250 + k * 90 : 0}ms`,
          };
          return (
            <div
              key={sl.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${n + 1} of ${slides.length}`}
              aria-hidden={!active}
              className={`relative [grid-area:1/1] ${active ? 'visible' : 'pointer-events-none invisible'}`}
              style={{
                transform: `translate3d(${x},0,0)`,
                transition: moving ? 'transform 900ms cubic-bezier(.65,0,.35,1), visibility 0s linear ' + (active ? '0s' : '900ms') : 'none',
              }}
            >
              {/* Original photo from the old website */}
              <div aria-hidden="true" className="absolute inset-0 -z-10">
                <Image src={sl.bg.src} alt="" fill priority={n === 0} sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>

              <div className="container grid min-h-[calc(100svh-68px)] items-center gap-10 pb-24 pt-12 lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr] lg:pt-16 xl:min-h-[700px]">
                <div>
                  <p className="eyebrow text-gold" style={enter(0)}>{sl.eyebrow}</p>
                  <Title className="mt-4 font-display text-[2.55rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-[4.4rem]">
                    <span className="block" style={enter(1)}>{sl.title}</span>
                    <span className="block text-gold" style={enter(2)}>{sl.highlight}</span>
                  </Title>
                  <svg viewBox="0 0 300 16" className="mt-5 h-4 w-60" aria-hidden="true" style={enter(3)}>
                    <path d="M2 8 C 40 0, 80 16, 120 8 S 200 0, 240 8 S 290 14, 298 8" fill="none" stroke="#FFC700" strokeWidth="2.5" strokeDasharray="7 6" strokeLinecap="round" />
                  </svg>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl" style={enter(3)}>{sl.text}</p>
                  <ul className="mt-6 grid max-w-lg grid-cols-2 gap-x-4 gap-y-2 text-[15px] text-white/90" style={enter(4)}>
                    {points.map((p) => (
                      <li key={p} className="flex items-center gap-2"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 text-gold"><path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" /></svg>{p}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3" style={enter(5)}>
                    <Link href={sl.primary.href} tabIndex={active ? 0 : -1} className="btn-gold">{sl.primary.label}</Link>
                    <Link href={sl.secondary.href} tabIndex={active ? 0 : -1} className="btn-ghost-light backdrop-blur">{sl.secondary.label}</Link>
                  </div>
                </div>

                {/* Three real patch photos on the yellow shape */}
                <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
                  <div className="absolute inset-[8%]" style={enter(1, 60)}>
                    <Image src={blob} alt="" fill sizes="(min-width:1024px) 440px, 80vw" className="object-contain" />
                  </div>
                  {/* Three real patch photos that slide around each other (centre, left, right). */}
                  {[0, 1, 2].map((k) => {
                    const c = sl.cards[k];
                    const spot = (k + (active ? rot : 0)) % 3; // 0 = centre, 1 = left, 2 = right
                    const place = spot === 0
                      ? 'translate3d(0,0,0) scale(1) rotate(-2deg)'
                      : spot === 1
                        ? 'translate3d(-50%,18%,0) scale(.72) rotate(-10deg)'
                        : 'translate3d(50%,25%,0) scale(.72) rotate(9deg)';
                    return (
                      <div key={c.src} className="absolute left-[22%] top-[12%] w-[56%]" style={withLayer(enter(spot === 0 ? 4 : spot === 1 ? 3 : 5, 220), spot === 0 ? 20 : 10)}>
                        <div
                          onClick={() => spot !== 0 && setRot((r) => (r + (spot === 1 ? 1 : 2)) % 3)}
                          className={`overflow-hidden rounded-[1.6rem] bg-white p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,.75)] ${spot === 0 ? '' : 'cursor-pointer'}`}
                          style={{ transform: place, transition: reduce ? 'none' : 'transform 1400ms cubic-bezier(.45,.05,.25,1)', willChange: 'transform', backfaceVisibility: 'hidden' }}
                        >
                          <Image src={c.src} alt="" width={c.width} height={c.height} priority={n === 0 && k === 0} sizes="(min-width:1024px) 300px, 50vw" className={`aspect-square w-full rounded-[1.1rem] ${c.fit === 'contain' ? 'object-contain' : 'object-cover'}`} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container flex items-center gap-3 pb-8">
          <button type="button" onClick={() => go(i - 1, -1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-ink/40 backdrop-blur hover:border-gold hover:text-gold" aria-label="Previous slide">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <ol className="flex items-center gap-2">
            {slides.map((sl, n) => (
              <li key={sl.id}>
                <button type="button" onClick={() => go(n)} aria-label={`Show slide ${n + 1}: ${sl.eyebrow}`} aria-current={n === i} className="relative block h-2 w-10 overflow-hidden rounded-full bg-white/20">
                  {n === i && <span key={`${i}-${paused}-${hover}`} className={`absolute inset-y-0 left-0 rounded-full bg-gold ${!reduce && !paused && !hover ? 'animate-progress' : 'w-full'}`} />}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => go(i + 1, 1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-ink/40 backdrop-blur hover:border-gold hover:text-gold" aria-label="Next slide">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
          <button type="button" onClick={() => setPaused((p) => !p)} className="ml-2 rounded-full border border-white/25 bg-ink/40 px-4 py-2 text-sm backdrop-blur hover:border-gold hover:text-gold" aria-pressed={paused}>
            {paused ? 'Play' : 'Pause'}
          </button>
          <p className="sr-only" aria-live="polite">Slide {i + 1} of {slides.length}: {s.eyebrow}</p>
        </div>
      </div>
    </section>
  );
}
