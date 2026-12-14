import BlogGrid from '@/components/blog/BlogGrid';
import { pageMetadata } from '@/lib/seo';
import { getAllPosts } from '@/lib/blog';
import { img } from '@/lib/images';
import PageHero from '@/components/layout/PageHero';

export const metadata = pageMetadata({
  title: 'Custom Patch Blog: Guides & Comparisons',
  description:
    'Custom patch guides and best-of lists: embroidered, PVC, leather, silicone and chenille patches, backings, ordering and digitizing. Filter by topic. Free quote.',
  path: '/blog',
  ogImage: '/og/blog.jpg',
  ogImageAlt: 'The Prime Graphics custom patch blog',
});

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function BlogIndex() {
  const posts = getAllPosts();
  const categories = Array.from(new Set(posts.map((p) => p.category)));
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Blog', path: '/blog' }]}
        images={posts.slice(0, 3).map((p) => p.image)}
        title="Custom Patch Blog"
        answer={<p>Practical guides to help you choose and order custom patches: how patch types compare, which backing to use, how to order, and how embroidery digitizing works. Every guide starts with a short answer, then the detail.</p>}
      />
      <section className="section">
        <div className="container">
          <h2 className="sr-only">All posts</h2>
          <BlogGrid
            categories={['Best lists', 'Patch types', 'Ordering & backings', 'Digitizing'].filter((c) => categories.includes(c))}
            posts={posts.map((p) => ({ slug: p.slug, title: p.title, description: p.description, category: p.category, readingMinutes: p.readingMinutes, date: p.datePublished, dateLabel: fmt(p.datePublished), image: img(p.image, p.imageAlt) }))}
          />
        </div>
      </section>
    </>
  );
}
