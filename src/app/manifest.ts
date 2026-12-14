export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { business } from '@/lib/site';

// Web app manifest (/manifest.webmanifest): name, colours and icons for phones.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Prime Graphics – Custom Patches',
    short_name: 'Prime Graphics',
    description: business.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0B0B',
    theme_color: '#0B0B0B',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
