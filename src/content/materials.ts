import type { Text } from "./categories";

/**
 * Materials and finishes, shown as a hairline list (How-we-work page).
 * Camandioti names no materials, finishes or fittings anywhere (only "material cilësor"), so the
 * list is empty and the section disappears. TODO(client): materials they work with.
 */
export type Material = { name: Text; text: Text; photo?: string; categories?: string[] };

export const materials: Material[] = [];

export function materialsFor(category?: string) {
  return materials.filter((m) => !category || !m.categories || m.categories.includes(category));
}
