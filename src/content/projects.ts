import type { Text } from "./categories";

/**
 * Real jobs, one entry per project (= one post or carousel), best first and categories mixed.
 * They feed the Projects page, the home "Recent work" and the category galleries.
 *
 * Camandioti: none yet. The six Instagram posts (2019-2020) are catalogue images, not jobs for
 * clients, so they are not projects (they appear, labelled illustrative, in the category gallery).
 * With no projects the home "Recent work" disappears and the Projects page is out of the nav.
 * TODO(client): photos of finished furniture in clients' homes (9+ for a Projects page).
 */
export type Project = {
  photos: string[];
  alt: Text[];
  category: string;
  area: Text | null;
  date: Text | null;
  href: string | null;
  source: "instagram" | "facebook" | "tiktok" | null;
  render?: boolean;
  /** Focal point of the cover for the tile crop, e.g. "50% 30%". */
  focus?: string;
};

export const projects: Project[] = [];

export function projectsFor(category: string) {
  return projects.filter((p) => p.category === category);
}
