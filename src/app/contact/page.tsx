import { pageMetadata } from '@/lib/seo';
import { business, patchTimingSentence } from '@/lib/site';
import PageHero from '@/components/layout/PageHero';
import QuoteForm from '@/components/contact/QuoteForm';
import SocialIcons from '@/components/layout/SocialIcons';
import { orderSteps } from '@/components/home/OrderSteps';

export const metadata = pageMetadata({
  title: 'Contact Us: Custom Patch Quote & Mockup',
  description:
    'Get a free quote for custom patches, embroidery digitizing or vector art. Upload your logo and we reply with a free digital mockup. Free quote today.',
  path: '/contact',
  ogImage: '/og/contact.jpg',
  ogImageAlt: 'Contact Prime Graphics for a free quote',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Contact', path: '/contact' }]}
        images={['/assets/embroideryPatch/chenille/custom-chenille-patch-be-the-best.jpg', '/assets/embroideryPatch/pvc/custom-pvc-patch-1.png', '/assets/embroideryPatch/patches/custom-embroidered-patch-9.png']}
        title="Get a Free Quote"
        answer={<p>Fill in the form with your design, patch type, size, quantity and backing, and we reply with a free digital mockup and quote. Prefer email or phone? Write to {business.email} or call {business.phone}.</p>}
      />
      <section className="section bg-paper-100">
        <div className="container grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div id="quote-form">
            <h2 className="mb-6 text-3xl font-extrabold">Quote and contact form</h2>
            <QuoteForm />
          </div>
          <aside className="space-y-6">
            <div className="rounded-3xl bg-ink p-7 text-white">
              <h2 className="text-2xl font-extrabold">Contact details</h2>
              <ul className="mt-5 space-y-4">
                <li><span className="block text-sm text-white/60">Email</span><a href={`mailto:${business.email}`} className="font-semibold hover:text-gold">{business.email}</a></li>
                <li><span className="block text-sm text-white/60">Phone</span><a href={business.phoneHref} className="font-semibold hover:text-gold">{business.phone}</a></li>
                <li><span className="block text-sm text-white/60">Address</span>{business.address.street},<br />{business.address.city} {business.address.postalCode},<br />{business.address.countryName}</li>
              </ul>
              <SocialIcons className="-ml-2 mt-5" />
            </div>
            <div className="rounded-3xl bg-white p-7 ring-1 ring-ink/10">
              <h2 className="text-2xl font-extrabold">What happens next?</h2>
              <ol className="mt-4 space-y-3 text-[15px] text-ink-600">
                {orderSteps.map((s, i) => <li key={s.title}><strong className="text-ink">{i + 1}. {s.title}.</strong> {s.text}</li>)}
              </ol>
              <p className="mt-4 text-sm text-ink-500">{patchTimingSentence}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
