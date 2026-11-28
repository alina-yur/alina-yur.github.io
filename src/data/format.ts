import type { ImageMetadata } from 'astro';

const projectImages = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

/** Look up an image in src/assets/projects by file name. */
export function projectImage(name?: string): ImageMetadata | undefined {
  if (!name) return undefined;
  const hit = Object.entries(projectImages).find(([path]) => path.endsWith('/' + name));
  return hit?.[1].default;
}

export const year = (d?: Date) => (d ? String(d.getUTCFullYear()) : '');

export const monthYear = (d?: Date) =>
  d ? d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';

export const talkTypeLabel: Record<string, string> = {
  talk: 'Talk',
  'deep-dive': 'Deep dive',
  keynote: 'Keynote',
  workshop: 'Workshop',
  bof: 'BOF',
  livestream: 'Livestream',
  interview: 'Interview',
  podcast: 'Podcast',
};

export const byDateDesc = <T extends { data: { date?: Date } }>(a: T, b: T) =>
  (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0);

const galleryImages = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*.{png,jpg,jpeg,webp}', { eager: true });

/** Look up an image in src/assets/gallery by file name. */
export function galleryImage(name: string): ImageMetadata {
  const hit = Object.entries(galleryImages).find(([path]) => path.endsWith('/' + name));
  if (!hit) throw new Error(`Gallery photo "${name}" not found in src/assets/gallery/`);
  return hit[1].default;
}
