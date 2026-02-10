export interface Episode {
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  audioUrl: string;
  duration?: string;
  thumbnail?: string;
  showNotes?: string;
}

import episodesJson from './episodes.json';

const episodesData = episodesJson as Episode[];

/** All episodes sorted by date (newest first). */
export function getEpisodes(): Episode[] {
  return [...episodesData].sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );
}

/** Single episode by slug, or undefined. */
export function getEpisodeBySlug(slug: string): Episode | undefined {
  return episodesData.find((e) => e.slug === slug);
}
