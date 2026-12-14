'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Adds the small scroll effects for the whole site with ONE IntersectionObserver:
 * - `.reveal` blocks fade/slide in
 * - `.stitch-line` SVGs "sew" themselves in
 * Content is visible without JavaScript; we only hide it after marking <html class="js-ready">.
 */
export default function MotionRoot() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-in), .stitch-line:not(.is-in)'));
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    // Anything already on screen is shown immediately (no flash, no layout shift).
    const vh = window.innerHeight;
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.95) el.classList.add('is-in');
    });
    root.classList.add('js-ready');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((el) => !el.classList.contains('is-in') && io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
