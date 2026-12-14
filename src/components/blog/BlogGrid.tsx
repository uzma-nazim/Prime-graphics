'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export type BlogCard = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingMinutes: number;
  date: string;
  dateLabel: string;
  image: { src: string; alt: string; width: number; height: number };
};

/** Blog list with topic filter buttons (like the FAQ topics). All posts stay in the HTML for Google. */
export default function BlogGrid({ posts, categories }: { posts: BlogCard[]; categories: string[] }) {
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? posts : posts.filter((p) => p.category === active);
  const btn = (label: string, count: number) => (
    <li key={label}>
      <button
        type="button"
        onClick={() => setActive(label)}
        aria-pressed={active === label}
        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active === label ? 'bg-ink text-white' : 'bg-paper-100 hover:bg-gold'}`}
      >
        {label} <span className={active === label ? 'text-white/70' : 'text-ink-500'}>({count})</span>
      </button>
    </li>
  );
  return (
    <>
      <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">Filter by topic</p>
      <ul className="mb-10 mt-3 flex flex-wrap gap-2" aria-label="Blog topics">
        {btn('All', posts.length)}
        {categories.map((c) => btn(c, posts.filter((p) => p.category === c).length))}
      </ul>
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug} hidden={!shown.includes(p)}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 transition hover:ring-ink">
              <Link href={`/blog/${p.slug}`} className="block aspect-[16/10] overflow-hidden bg-ink" tabIndex={-1} aria-hidden="true">
                <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(min-width:1024px) 380px, (min-width:640px) 46vw, 92vw" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-ink-500">{p.category} · {p.readingMinutes} min read</p>
                <h3 className="mt-2 text-xl font-bold leading-snug"><Link href={`/blog/${p.slug}`} className="decoration-gold decoration-2 underline-offset-4 hover:underline">{p.title}</Link></h3>
                <p className="mt-3 line-clamp-3 text-[15px] text-ink-500">{p.description}</p>
                <p className="mt-auto pt-4 text-sm text-ink-500"><time dateTime={p.date}>{p.dateLabel}</time></p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
