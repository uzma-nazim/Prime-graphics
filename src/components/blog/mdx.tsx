import Image from 'next/image';
import Link from 'next/link';
import type { ComponentType, ReactNode } from 'react';
import { img } from '@/lib/images';
import { slugify } from '@/lib/blog';
import QuoteLink from '@/components/ui/QuoteLink';

const text = (children: ReactNode): string =>
  typeof children === 'string' ? children : Array.isArray(children) ? children.map(text).join('') : (children as { props?: { children?: ReactNode } })?.props?.children ? text((children as { props: { children: ReactNode } }).props.children) : '';

/** Components available inside every MDX blog post. */
// MDX passes different props to each component, so the map itself is loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mdxComponents: Record<string, ComponentType<any>> = {
  h2: ({ children }: { children: ReactNode }) => <h2 id={slugify(text(children))}>{children}</h2>,
  h3: ({ children }: { children: ReactNode }) => <h3 id={slugify(text(children))}>{children}</h3>,
  a: ({ href = '', children }: { href?: string; children: ReactNode }) =>
    href.startsWith('/') || href.startsWith('#') ? <Link href={href}>{children}</Link> : /^https:\/\/(www\.)?theprimegraphics\.com/.test(href) ? <a href={href}>{children}</a> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
  table: ({ children }: { children: ReactNode }) => <div className="table-wrap"><table>{children}</table></div>,
  /** <PostImage src="/assets/..." alt="..." caption="..." /> — a photo from /public/assets. */
  PostImage: ({ src, alt, caption }: { src: string; alt: string; caption?: string }) => {
    const im = img(src, alt);
    return (
      <figure className="my-8">
        <Image src={im.src} alt={alt} width={im.width} height={im.height} sizes="(min-width:768px) 720px, 92vw" className="w-full rounded-2xl bg-paper-100 object-contain" />
        {caption && <figcaption className="mt-2 text-sm text-ink-500">{caption}</figcaption>}
      </figure>
    );
  },
  /** <QuoteBox type="PVC (rubber) patches">Text</QuoteBox> — a call-to-action box inside a post. */
  QuoteBox: ({ type, children }: { type?: string; children: ReactNode }) => (
    <aside className="not-prose my-10 rounded-2xl bg-ink p-6 text-white">
      <p className="text-lg">{children}</p>
      <QuoteLink type={type} className="mt-4">Get a free quote and mockup</QuoteLink>
    </aside>
  ),
};
