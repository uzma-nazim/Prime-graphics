import type { Faq } from '@/lib/schema';

/**
 * FAQ list built on native <details>. The answers are always in the server HTML (Google can read them),
 * they work with keyboard and screen readers, and they need no JavaScript.
 */
export default function FaqList({ faqs, dark = false, headingLevel = 3 }: { faqs: Faq[]; dark?: boolean; headingLevel?: 3 | 4 }) {
  const H = headingLevel === 3 ? 'h3' : 'h4';
  return (
    <div className={`divide-y ${dark ? 'divide-white/10 border-white/10' : 'divide-ink/10 border-ink/10'} border-y`}>
      {faqs.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className={`flex cursor-pointer items-start justify-between gap-6 py-4 ${dark ? 'text-white' : 'text-ink'}`}>
            <H className="font-sans text-[17px] font-semibold leading-snug tracking-normal">{f.q}</H>
            <span aria-hidden="true" className={`faq-icon mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-lg leading-none transition-transform ${dark ? 'bg-white/10 text-gold' : 'bg-gold text-ink'}`}>+</span>
          </summary>
          <p className={`pb-5 pr-10 leading-relaxed ${dark ? 'text-white/75' : 'text-ink-500'}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
