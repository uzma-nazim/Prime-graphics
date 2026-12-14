import SectionHeading from '@/components/ui/SectionHeading';
import QuoteLink from '@/components/ui/QuoteLink';
import StitchLine from '@/components/ui/StitchLine';
import { patchTimingSentence } from '@/lib/site';

export const orderSteps = [
  { title: 'Send your design', text: 'Upload your logo or idea with the size, quantity, patch type and backing you want. A rough sketch is fine.' },
  { title: 'Get a free mockup and quote', text: 'We send a free digital mockup of your patch and a clear quote, including the minimum quantity and timeline for your order.' },
  { title: 'Approve and pay', text: 'Ask for changes until it looks right. Once you approve the mockup, pay securely by PayPal or card.' },
  { title: 'We make and ship', text: 'Your patches are produced, checked and shipped to you anywhere in the world.' },
];

/** "How does ordering work?" — numbered steps (AEO-friendly). Used on Home and /embroidery-patch. */
export default function OrderSteps({ headingAs = 'h2', id }: { headingAs?: 'h2' | 'h3'; id?: string }) {
  const H = headingAs === 'h2' ? 'h3' : 'h4';
  return (
    <section id={id} className="section relative overflow-hidden bg-gold">
      <div aria-hidden="true" className="absolute inset-0 bg-[url('/assets/packages-bg.png')] bg-cover bg-center opacity-70" />
      <div className="container relative">
        <SectionHeading as={headingAs} eyebrow="How it works" title="How do I order custom patches?" intro={<p>Ordering takes four simple steps and you see a free mockup before anything is made. {patchTimingSentence}</p>} />
        <StitchLine className="mt-10 hidden h-5 w-full md:block" color="#0B0B0B" />
        <ol className="mt-4 grid gap-5 md:grid-cols-4">
          {orderSteps.map((s, i) => (
            <li key={s.title} className="reveal stitch relative rounded-[1.6rem] bg-ink p-6 pt-8 text-white shadow-[0_24px_40px_-20px_rgba(0,0,0,.6)] transition hover:-translate-y-1.5" style={{ transitionDelay: `${i * 90}ms` }}>
              <span aria-hidden="true" className="font-display text-6xl font-extrabold text-gold/90">{i + 1}</span>
              <H className="mt-3 font-display text-xl font-bold">{s.title}</H>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
        <QuoteLink variant="dark" className="mt-10">Start step 1: send your design</QuoteLink>
      </div>
    </section>
  );
}
