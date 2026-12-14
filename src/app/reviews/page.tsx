import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { testimonials, reviewVideos, websiteReviewVideo, realVideos } from '@/content/testimonials';
import { videoSchema } from '@/lib/schema';
import PageHero from '@/components/layout/PageHero';
import VideoReview from '@/components/ui/VideoReview';
import Testimonials from '@/components/home/Testimonials';
import JsonLd from '@/components/ui/JsonLd';
import QuoteLink from '@/components/ui/QuoteLink';

export const metadata = pageMetadata({
  title: 'Prime Graphics Reviews & Client Videos',
  description:
    'Read and watch what clients say about Prime Graphics: custom patches, embroidery digitizing and vector art with fast turnaround. Get your free quote.',
  path: '/reviews',
  ogImage: '/og/reviews.jpg',
  ogImageAlt: 'Prime Graphics client reviews and videos',
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Reviews', path: '/reviews' }]}
        images={['/assets/review/posters/brian-review-video-poster.jpg', '/assets/embroideryPatch/pvc/custom-pvc-patch-5.png', '/assets/review/posters/drew-review-video-poster.jpg']}
        title="Prime Graphics Reviews"
        answer={<p>Clients choose Prime Graphics for fast turnaround, clean files, careful attention to detail and friendly communication. Below are video reviews and written testimonials from real clients who order custom patches, embroidery digitizing and vector art from us.</p>}
      />
      <section className="dark section relative isolate overflow-hidden text-white" aria-labelledby="videos-h">
        <Image src="/assets/heroslider2.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/85" />
        <div className="container">
          <h2 id="videos-h" className="h-section">Client video reviews</h2>
          <p className="mt-4 max-w-2xl text-white/75">Press play to watch. Videos never play on their own.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviewVideos.map((v) => <VideoReview key={v.id} src={v.src} poster={v.poster} name={v.name} quote={v.quote} />)}
          </div>
        </div>
      </section>
      <section className="section bg-gold" aria-labelledby="web-h">
        <div className="container grid items-center gap-10 md:grid-cols-[1fr_320px]">
          <div>
            <h2 id="web-h" className="text-3xl font-extrabold md:text-4xl">Website client reviews</h2>
            <p className="mt-3 max-w-2xl text-lg">We also design websites for small businesses. Press play to hear from a website client, and see the finished sites on our <Link href="/website-design" className="font-semibold underline underline-offset-4">website design</Link> page.</p>
          </div>
          <VideoReview src={websiteReviewVideo.src} poster={websiteReviewVideo.poster} name={websiteReviewVideo.name} quote={websiteReviewVideo.quote} label={websiteReviewVideo.label} />
        </div>
      </section>
      <section className="section bg-paper-100" aria-labelledby="written-h">
        <div className="container">
          <h2 id="written-h" className="h-section">Written testimonials</h2>
          <p className="mt-4 max-w-2xl text-ink-500">Real 5-star reviews from our clients.</p>
          <div className="mt-10"><Testimonials light items={testimonials} /></div>
          <QuoteLink variant="dark" className="mt-12">Start your order with a free quote</QuoteLink>
        </div>
      </section>
      <JsonLd data={realVideos([...reviewVideos, websiteReviewVideo]).map((v) => videoSchema({ name: v.title, description: v.description, contentUrl: v.src, thumbnailUrl: v.poster, uploadDate: v.uploadDate, duration: v.duration }))} />
    </>
  );
}
