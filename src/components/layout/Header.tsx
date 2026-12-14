import Image from 'next/image';
import Link from 'next/link';
import { nav } from '@/lib/nav';
import { business } from '@/lib/site';
import MobileNav from './MobileNav';
import SocialIcons from './SocialIcons';

/** Site header: black info bar (desktop) + sticky white bar with logo, menu and the always-visible quote button. */
export default function Header() {
  return (
    <header>
      <a href="#main" className="sr-only z-[60] rounded-md bg-gold px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <div className="hidden bg-ink text-white lg:block">
        <div className="container flex h-10 items-center justify-between text-[13px]">
          <p className="text-white/80">Custom patches, embroidery digitizing &amp; vector art · UK, USA &amp; worldwide</p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${business.email}`} className="hover:text-gold">{business.email}</a>
            <a href={business.phoneHref} className="hover:text-gold">{business.phone}</a>
            <SocialIcons className="-mr-2" />
          </div>
        </div>
      </div>
      <div className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container flex h-[68px] items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="flex items-center gap-3" aria-label="Prime Graphics home">
            <Image src={business.logo} alt="Prime Graphics logo" width={52} height={52} className="h-11 w-11 lg:h-[52px] lg:w-[52px]" />
            <span className="font-display text-lg font-extrabold leading-none">Prime<br className="sm:hidden" /> Graphics</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 text-[14px] font-medium xl:gap-1 xl:text-[15px]">
              {nav.map((item) => (
                <li key={item.href} className="group relative">
                  <Link href={item.href} className="flex items-center gap-1 rounded-full px-2.5 py-2 hover:bg-paper-100 xl:px-3">
                    {item.label}
                    {item.children && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="transition group-hover:rotate-180"><path d="m6 9 6 6 6-6" /></svg>}
                  </Link>
                  {item.children && (
                    // Dropdown opens on hover and on keyboard focus (focus-within). Links are always in the HTML.
                    <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <ul className="w-64 rounded-2xl bg-ink p-2 text-white shadow-card">
                        {item.children.map((c) => (
                          <li key={c.href}><Link href={c.href} className="block rounded-xl px-4 py-2.5 text-[15px] hover:bg-white/10 hover:text-gold">{c.label}</Link></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact#quote-form" className="btn-gold hidden !px-5 sm:inline-flex">Get a free quote</Link>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
