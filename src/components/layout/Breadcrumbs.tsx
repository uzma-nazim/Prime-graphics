import Link from 'next/link';
import JsonLd from '@/components/ui/JsonLd';
import { breadcrumbSchema, type Crumb } from '@/lib/schema';

/** Visible breadcrumbs + matching BreadcrumbList JSON-LD. Home is added automatically. */
export default function Breadcrumbs({ items, dark = true }: { items: Crumb[]; dark?: boolean }) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={dark ? 'text-gold' : 'font-semibold text-ink'}>{c.name}</span>
                ) : (
                  <>
                    <Link href={c.path} className={`underline-offset-4 hover:underline ${dark ? 'text-white/70 hover:text-white' : 'text-ink-500 hover:text-ink'}`}>{c.name}</Link>
                    <span aria-hidden="true" className={dark ? 'text-white/30' : 'text-ink/30'}>/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}
