import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { websiteReviewVideo } from '@/content/testimonials';
import VideoReview from '@/components/ui/VideoReview';
import { webProjects, webServices, webSteps, webFaqs } from '@/content/websites';
import { faqSchema, serviceSchema } from '@/lib/schema';
import PageHero from '@/components/layout/PageHero';
import BrowserMockup from '@/components/web/BrowserMockup';
import FaqList from '@/components/ui/FaqList';
import JsonLd from '@/components/ui/JsonLd';
import QuoteLink from '@/components/ui/QuoteLink';
import StitchLine from '@/components/ui/StitchLine';

export const metadata = pageMetadata({
  title: 'Website Design for Small Businesses',
  description:
    'Custom website design and redesign for print shops, embroidery and small businesses: mobile-first, SEO-ready and easy to update. See our work. Free quote.',
  path: '/website-design',
  ogImage: '/og/website-design.jpg',
  ogImageAlt: 'Website design by Prime Graphics',
});

export default function WebsiteDesignPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', path: '/services' }, { name: 'Website Design', path: '/website-design' }]}
        eyebrow="Custom websites · Redesigns"
        title="Website Design"
        answer={<p>Prime Graphics designs and redesigns websites for print shops, embroidery and promotional product businesses, trades and other small businesses. Every website is custom, mobile-first and SEO-ready, with clear service pages, product catalogues and quote forms that turn visitors into customers.</p>}
        images={['/assets/websites/405-print-bar-branding-website-home.jpg', '/assets/websites/405-overhead-garage-door-website-home.jpg', '/assets/websites/405-print-bar-website-services-section.jpg']}
      >
        <QuoteLink type="Website design">Get a free website quote</QuoteLink>
        <a href="#our-websites" className="btn-ghost-dark">See websites we built</a>
      </PageHero>

      {/* Portfolio */}
      <section id="our-websites" className="section bg-white" aria-labelledby="portfolio-h">
        <div className="container">
          <p className="eyebrow text-ink-500">Our work</p>
          <h2 id="portfolio-h" className="h-section mt-3">Websites we have designed</h2>
          <p className="answer mt-6 max-w-3xl">Here are two recent websites we designed and built for clients in the USA. Each one has its own look, built around the client’s brand colours, services and customers.</p>
          <div className="mt-14 space-y-20">
            {webProjects.map((p, i) => (
              <article key={p.id} className={`reveal grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block transition-transform duration-500 [perspective:1200px] hover:-translate-y-1" aria-label={`Visit the ${p.name} website (opens in a new tab)`}>
                  <div className={`transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${i % 2 ? '[transform:rotateY(8deg)]' : '[transform:rotateY(-8deg)]'} group-hover:[transform:rotateY(0deg)] motion-reduce:transform-none`}>
                    <BrowserMockup p={p} />
                  </div>
                  {p.shots.length > 1 && (
                    <div className={`relative -mt-16 w-[62%] transition-transform duration-700 group-hover:-translate-y-2 ${i % 2 ? 'mr-auto -ml-4' : 'ml-auto -mr-4'}`}>
                      <BrowserMockup p={p} shot={1} sizes="(min-width:1024px) 400px, 60vw" />
                    </div>
                  )}
                </a>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">{p.industry}</p>
                  <h3 className="mt-2 text-3xl font-extrabold">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-ink-600">{p.summary}</p>
                  <h4 className="mt-6 font-sans text-sm font-bold uppercase tracking-wider">What we built</h4>
                  <ul className="mt-3 space-y-2 text-ink-600">{p.built.map((b) => <li key={b} className="flex gap-2"><span aria-hidden="true" className="text-gold-700">●</span>{b}</li>)}</ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">{p.tech.map((t) => <li key={t} className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-gold">{t}</li>)}</ul>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-dark mt-7">Visit {p.domain}</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-paper-100" aria-labelledby="what-h">
        <div className="container">
          <p className="eyebrow text-ink-500">What we do</p>
          <h2 id="what-h" className="h-section mt-3">What does our website design service include?</h2>
          <p className="answer mt-6 max-w-3xl">We handle the whole website: planning the pages, the design, building it, adding your content and making it fast, mobile-friendly and ready for Google.</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {webServices.map((s, k) => (
              <li key={s.title} className="reveal rounded-[1.6rem] bg-white p-6 shadow-card ring-1 ring-ink/5 transition hover:-translate-y-1" style={{ transitionDelay: `${(k % 3) * 80}ms` }}>
                <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl bg-gold font-display text-lg font-extrabold">{k + 1}</span>
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="section relative overflow-hidden bg-gold" aria-labelledby="process-h">
        <div aria-hidden="true" className="absolute inset-0 bg-[url('/assets/packages-bg.png')] bg-cover bg-center opacity-70" />
        <div className="container relative">
          <p className="eyebrow text-ink">How it works</p>
          <h2 id="process-h" className="h-section mt-3">How do we build your website?</h2>
          <StitchLine className="mt-8 hidden h-5 w-full md:block" color="#0B0B0B" />
          <ol className="mt-4 grid gap-5 md:grid-cols-4">
            {webSteps.map((s, i) => (
              <li key={s.title} className="reveal stitch relative rounded-[1.6rem] bg-ink p-6 pt-8 text-white">
                <span aria-hidden="true" className="font-display text-5xl font-extrabold text-gold">{i + 1}</span>
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="section bg-white" aria-labelledby="web-reviews-h">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-ink-500">Client reviews</p>
            <h2 id="web-reviews-h" className="h-section mt-3">What do our website clients say?</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">Press play to hear from a business owner we built a website for: how the project went and what the new site did for his business.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteLink type="Website design" variant="dark">Get a free website quote</QuoteLink>
              <Link href="/reviews" className="btn-ghost-dark">All client reviews</Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-xs">
            <VideoReview src={websiteReviewVideo.src} poster={websiteReviewVideo.poster} name={websiteReviewVideo.name} quote={websiteReviewVideo.quote} label={websiteReviewVideo.label} />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section bg-paper-100" aria-labelledby="web-faq-h">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="web-faq-h" className="h-section">Website design FAQs</h2>
            <p className="mt-4 text-ink-500">Have another question? Send it with your quote request and we reply quickly.</p>
            <QuoteLink type="Website design" variant="dark" className="mt-8">Get a free website quote</QuoteLink>
          </div>
          <FaqList faqs={webFaqs} />
        </div>
      </section>

      <JsonLd data={[serviceSchema({ name: 'Website Design', serviceType: 'Website design and redesign', description: 'Custom, mobile-first and SEO-ready website design and redesign for print shops, embroidery businesses and small businesses.', path: '/website-design' }), faqSchema(webFaqs)]} />
    </>
  );
}
