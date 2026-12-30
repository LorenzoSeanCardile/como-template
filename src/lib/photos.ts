import type { ImageMetadata } from 'astro';

// Every photo in src/assets/photos, by file name without the extension.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true });

const photos = new Map(
  Object.entries(files).map(([path, file]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), file.default]),
);

export const findPhoto = (name: string) => photos.get(name);
