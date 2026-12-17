import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true }
);

const imageMap = new Map<string, ImageMetadata>();

for (const [key, mod] of Object.entries(modules)) {
  // Normalise '../assets/photos/foo.jpg' -> '/photos/foo.jpg'
  const normalized = key.replace(/^\.\.\/assets/, '');
  imageMap.set(normalized, mod.default);
}

/**
 * Look up a local content image in src/assets/ by its web path (e.g. '/photos/coach-pads.jpg').
 * Throws at build time if an image is missing so broken references are caught immediately.
 */
export function getAssetImage(webPath: string): ImageMetadata {
  const key = webPath.startsWith('/') ? webPath : `/${webPath}`;
  const meta = imageMap.get(key);
  if (!meta) {
    throw new Error(`Missing image in src/assets: ${key}`);
  }
  return meta;
}
