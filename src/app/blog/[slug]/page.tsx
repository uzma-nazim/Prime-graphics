import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { getAllPosts, getPost, related, toc } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import { blogPostingSchema, faqSchema } from '@/lib/schema';
import { img } from '@/lib/images';
import { mdxComponents } from '@/components/blog/mdx';
import PageHero from '@/components/layout/PageHero';
import FaqList from '@/components/ui/FaqList';
import JsonLd from '@/components/ui/JsonLd';
import QuoteLink from '@/components/ui/QuoteLink';

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.description, path: `/blog/${p.slug}`, ogImage: p.image, ogImageAlt: p.imageAlt, type: 'article', publishedTime: p.datePublished, modifiedTime: p.dateModified });
}

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { content } = await compileMDX({ source: post.content, components: mdxComponents, options: { mdxOptions: { remarkPlugins: [remarkGfm] } } });
  const contents = toc(post.content);
  const more = related(post.slug);
  const hero = img(post.image, post.imageAlt);
  const path = `/blog/${post.slug}`;

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Blog', path: '/blog' }, { name: post.title, path }]}
        images={[post.image, ...more.map((r) => r.image)]}
        eyebrow={post.category}
        title={post.title}
        answer={
          <p className="text-base text-ink-500">
            By {post.author} · Published <time dateTime={post.datePublished}>{fmt(post.datePublished)}</time>
            {post.dateModified !== post.datePublished && <> · Updated <time dateTime={post.dateModified}>{fmt(post.dateModified)}</time></>} · {post.readingMinutes} min read
          </p>
        }
      />
      <div className="container grid gap-12 py-12 lg:grid-cols-[1fr_300px] lg:py-16">
        <article className="min-w-0">
          {post.takeaways.length > 0 && (
            <section aria-labelledby="key-takeaways" className="mb-10 rounded-3xl border-l-4 border-gold bg-paper-100 p-6 md:p-8">
              <h2 id="key-takeaways" className="text-xl font-extrabold md:text-2xl">Key takeaways</h2>
              <ul className="mt-4 space-y-2 text-[17px] leading-relaxed text-ink-700">
                {post.takeaways.map((t) => <li key={t} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gold" />{t}</li>)}
              </ul>
            </section>
          )}
          <Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} priority sizes="(min-width:1024px) 760px, 92vw" className="mb-10 max-h-[460px] w-full rounded-3xl bg-ink object-contain" />
          <div className="prose-pg">{content}</div>

          {post.faqs.length > 0 && (
            <section aria-labelledby="post-faq" className="mt-14">
              <h2 id="post-faq" className="text-2xl font-extrabold md:text-3xl">Frequently asked questions</h2>
              <div className="mt-5"><FaqList faqs={post.faqs} /></div>
            </section>
          )}

          <div className="mt-14 rounded-3xl bg-gold p-8">
            <h2 className="text-2xl font-extrabold">Ready to make your patches?</h2>
            <p className="mt-2 text-lg">Send your logo and get a free digital mockup and quote.</p>
            <QuoteLink variant="dark" className="mt-5">Get a free quote</QuoteLink>
          </div>
        </article>

        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          {contents.length > 0 && (
            <nav aria-label="Table of contents" className="rounded-3xl bg-paper-100 p-6">
              <p className="font-display text-lg font-bold">In this guide</p>
              <ol className="mt-3 space-y-2 text-[15px]">
                {contents.map((h) => (
                  <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}><a href={`#${h.id}`} className="text-ink-600 hover:text-ink hover:underline decoration-gold decoration-2 underline-offset-4">{h.text}</a></li>
                ))}
              </ol>
            </nav>
          )}
          {more.length > 0 && (
            <nav aria-label="Related posts" className="rounded-3xl bg-ink p-6 text-white">
              <p className="font-display text-lg font-bold text-gold">Related guides</p>
              <ul className="mt-3 space-y-3 text-[15px]">
                {more.map((r) => <li key={r.slug}><Link href={`/blog/${r.slug}`} className="hover:text-gold">{r.title}</Link></li>)}
              </ul>
            </nav>
          )}
        </aside>
      </div>
      <JsonLd
        data={[
          blogPostingSchema({ title: post.title, description: post.description, path, image: post.image, datePublished: post.datePublished, dateModified: post.dateModified, author: post.author, keyword: post.keyword, category: post.category, wordCount: post.wordCount, takeaways: post.takeaways }),
          ...(post.faqs.length ? [faqSchema(post.faqs)] : []),
        ]}
      />
    </>
  );
}
