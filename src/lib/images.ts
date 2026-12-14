import sizes from './image-sizes.json';

export type Img = { src: string; width: number; height: number; alt: string };

/** Returns a photo with its real width/height (from image-sizes.json) so next/image never shifts the layout. */
export function img(src: string, alt: string): Img {
  const s = (sizes as Record<string, number[]>)[src];
  if (!s) throw new Error(`Image not found in image-sizes.json: ${src} (run node scripts/image-sizes.mjs)`);
  return { src, width: s[0], height: s[1], alt };
}
