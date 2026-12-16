import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', {
  eager: true,
});

/** Look up a photo in src/assets/photos by file name without the extension. */
export function photo(name: string): ImageMetadata {
  const hit = files[`../assets/photos/${name}.jpg`];
  if (!hit) throw new Error(`Missing photo: src/assets/photos/${name}.jpg`);
  return hit.default;
}
