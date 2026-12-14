import Link from 'next/link';

/** Big, bold gallery heading with a yellow highlight that sweeps in on scroll. */
export default function GalleryTitle({ lead, highlight, tail, text, href }: { lead: string; highlight: string; tail: string; text: string; href: string }) {
  return (
    <div className="reveal gallery-title mt-20 flex flex-col gap-5 border-b-2 border-ink/90 pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <div>
          <h3 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {lead} <span className="gallery-hl">{highlight}</span> {tail}
          </h3>
          <p className="mt-2 text-base text-ink-500 md:text-lg">{text}</p>
        </div>
      </div>
      <Link href={href} className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border-2 border-ink px-5 py-2.5 text-sm font-bold transition hover:bg-ink hover:text-gold md:self-auto">
        See all
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
}
