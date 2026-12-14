import Link from 'next/link';
import type { ReactNode } from 'react';

/** Quote button. `type` pre-selects the service in the /contact form (e.g. "PVC (rubber) patches"). */
export default function QuoteLink({ type, children, variant = 'gold', className = '' }: { type?: string; children: ReactNode; variant?: 'gold' | 'dark' | 'ghost-light' | 'ghost-dark'; className?: string }) {
  const href = type ? `/contact?type=${encodeURIComponent(type)}#quote-form` : '/contact#quote-form';
  return (
    <Link href={href} className={`btn-${variant} ${className}`}>
      {children}
    </Link>
  );
}
