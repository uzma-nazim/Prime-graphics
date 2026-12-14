import { patchTypes } from './site';

// Main menu. Every page of the site is reachable from here (≤ 2 clicks from any page).
export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Custom Patches',
    href: '/embroidery-patch',
    children: [
      { label: 'All custom patches', href: '/embroidery-patch' },
      ...patchTypes.map((p) => ({ label: `${p.short} patches`, href: `/embroidery-patch#${p.id}` })),
      { label: 'Compare patch types', href: '/embroidery-patch#compare-patch-types' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'All services', href: '/services' },
      { label: 'Embroidery digitizing', href: '/embroidery-digitizing' },
      { label: 'Vector art & graphic design', href: '/vector-art-services' },
      { label: 'Laser engraving designs', href: '/services#engraving' },
      { label: 'Website design', href: '/website-design' },
    ],
  },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
