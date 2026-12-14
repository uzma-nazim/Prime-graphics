// Blog posts live as MDX files in /content/blog. To add a post, copy an existing file,
// change the front matter at the top (title, description, dates, keyword, faqs…) and write in Markdown.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Faq } from './schema';

const DIR = path.join(process.cwd(), 'content', 'blog');

export type PostMeta = {
  slug: string;
  title: string; // H1 on the post
  seoTitle: string; // <title> without " | Prime Graphics" (title + brand must be 50–60 chars)
  description: string; // 140–160 characters, ends with a call to action
  keyword: string;
  category: string;
  author: string;
  datePublished: string;
  dateModified: string;
  image: string;
  imageAlt: string;
  faqs: Faq[];
  /** 3–4 short facts shown in a box at the top of the post (answer-first for Google and AI). */
  takeaways: string[];
  readingMinutes: number;
  wordCount: number;
};

export function getAllPosts(): (PostMeta & { content: string })[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
      const { data, content } = matter(raw);
      const rt = readingTime(content);
      return {
        slug: file.replace(/\.mdx$/, ''),
        title: data.title,
        seoTitle: data.seoTitle ?? data.title,
        description: data.description,
        keyword: data.keyword,
        category: data.category,
        author: data.author ?? 'Prime Graphics Team',
        datePublished: data.datePublished,
        dateModified: data.dateModified ?? data.datePublished,
        image: data.image,
        imageAlt: data.imageAlt,
        faqs: data.faqs ?? [],
        takeaways: data.takeaways ?? [],
        readingMinutes: Math.max(1, Math.ceil(rt.minutes)),
        wordCount: rt.words,
        content,
      };
    })
    .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
}

export function getPost(slug: string) {
  return getAllPosts().find((p) => p.slug === slug);
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[’'"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Table of contents from the "## " and "### " headings of a post. */
export function toc(content: string) {
  return content
    .split('\n')
    .filter((l) => /^#{2,3} /.test(l))
    .map((l) => ({ level: l.startsWith('### ') ? 3 : 2, text: l.replace(/^#{2,3} /, '').trim(), id: slugify(l.replace(/^#{2,3} /, '')) }));
}

/** Related posts: same category first, then the newest others. */
export function related(slug: string, n = 3) {
  const all = getAllPosts();
  const me = all.find((p) => p.slug === slug);
  const others = all.filter((p) => p.slug !== slug);
  return [...others.filter((p) => p.category === me?.category), ...others.filter((p) => p.category !== me?.category)].slice(0, n);
}
