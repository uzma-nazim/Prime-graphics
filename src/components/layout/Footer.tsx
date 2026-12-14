import Image from 'next/image';
import Link from 'next/link';
import { business, patchTypes } from '@/lib/site';
import SocialIcons from './SocialIcons';
import StitchLine from '@/components/ui/StitchLine';

/** Footer: same business facts as everywhere else (name, description, contact), plus links to every page. */
export default function Footer() {
  const cols = [
    { title: 'Custom patches', links: [{ label: 'All custom patches', href: '/embroidery-patch' }, ...patchTypes.map((p) => ({ label: p.name, href: `/embroidery-patch#${p.id}` }))] },
    { title: 'Services', links: [{ label: 'All services', href: '/services' }, { label: 'Embroidery digitizing', href: '/embroidery-digitizing' }, { label: 'Vector art & graphic design', href: '/vector-art-services' }, { label: 'Laser engraving designs', href: '/services#engraving' }, { label: 'Website design', href: '/website-design' }, { label: 'Prices & packages', href: '/#packages' }] },
    { title: 'Company', links: [{ label: 'About Prime Graphics', href: '/about' }, { label: 'Client reviews', href: '/reviews' }, { label: 'Blog', href: '/blog' }, { label: 'FAQ', href: '/faq' }, { label: 'Contact & free quote', href: '/contact' }] },
  ];
  return (
    <footer className="dark relative isolate overflow-hidden bg-ink pb-24 text-white lg:pb-0">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/assets/footer-bg.png')] bg-cover bg-top opacity-60" />
      <div className="container pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src={business.logo} alt="Prime Graphics logo" width={56} height={56} />
              <span className="font-display text-2xl font-extrabold">Prime Graphics</span>
            </Link>
            <p className="mt-5 max-w-md leading-relaxed text-white/70">{business.description}</p>
            <ul className="mt-6 space-y-2 text-[15px]">
              <li><a href={`mailto:${business.email}`} className="hover:text-gold">{business.email}</a></li>
              <li><a href={business.phoneHref} className="hover:text-gold">{business.phone}</a></li>
              <li className="text-white/70">{business.address.street}, {business.address.city} {business.address.postalCode}, {business.address.countryName}</li>
            </ul>
            <SocialIcons className="-ml-2 mt-5" />
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <h2 className="font-sans text-sm font-semibold uppercase tracking-[.16em] text-gold">{c.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-[15px] text-white/75 hover:text-white">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <StitchLine className="mt-14 h-4 w-full" color="rgba(255,199,0,.45)" />
        <div className="flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Prime Graphics. All rights reserved.</p>
          <p>Payments: PayPal · debit &amp; credit cards via PayPal</p>
        </div>
      </div>
    </footer>
  );
}
