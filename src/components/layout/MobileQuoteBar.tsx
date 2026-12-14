import Link from 'next/link';
import { business } from '@/lib/site';

/** Always-visible quote bar on phones (the header button covers desktop). */
export default function MobileQuoteBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 p-3 backdrop-blur lg:hidden">
      <div className="flex gap-2">
        <a href={business.phoneHref} className="btn-ghost-light flex-1 !px-3 !text-sm">Call us</a>
        <Link href="/contact#quote-form" className="btn-gold flex-[2] !px-3 !text-sm">Get a free quote</Link>
      </div>
    </div>
  );
}
