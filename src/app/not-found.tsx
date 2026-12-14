import Link from 'next/link';
import type { Metadata } from 'next';

// Custom 404 page. Next.js returns a real 404 status code for it, and it is never indexed.
export const metadata: Metadata = { title: 'Page not found | Prime Graphics', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="dark bg-ink text-white">
      <div className="container py-24 md:py-36">
        <p className="eyebrow text-gold">Error 404</p>
        <h1 className="mt-4 max-w-2xl text-5xl font-extrabold md:text-7xl">This page came unstitched.</h1>
        <p className="mt-6 max-w-xl text-lg text-white/75">The page you are looking for does not exist or has moved. Try one of these instead:</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li><Link href="/" className="btn-gold">Home page</Link></li>
          <li><Link href="/embroidery-patch" className="btn-ghost-light">Custom patches</Link></li>
          <li><Link href="/services" className="btn-ghost-light">Services</Link></li>
          <li><Link href="/contact" className="btn-ghost-light">Contact us</Link></li>
        </ul>
      </div>
    </section>
  );
}
