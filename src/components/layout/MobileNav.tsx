'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { nav } from '@/lib/nav';

/** Mobile menu: a full-height panel with every link. Closes on route change and with Esc. */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Close the menu when the page changes (React's "adjust state on prop change" pattern, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white">
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}</svg>
      </button>
      {/* Rendered into <body>: the sticky header's blur would otherwise clip a fixed panel to the header's height. */}
      {open && createPortal(
      <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[68px] z-50 overflow-y-auto bg-ink px-5 pb-28 pt-4 text-white">
        <nav aria-label="Mobile">
          <ul className="divide-y divide-white/10">
            {nav.map((item) => (
              <li key={item.href} className="py-3">
                <Link href={item.href} className="block py-1 text-xl font-semibold">{item.label}</Link>
                {item.children && (
                  <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                    {item.children.slice(1).map((c) => (
                      <li key={c.href}><Link href={c.href} className="block py-1.5 text-[15px] text-white/70 hover:text-gold">{c.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>,
        document.body,
      )}
    </div>
  );
}
