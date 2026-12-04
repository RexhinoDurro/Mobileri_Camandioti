import type { Text } from "./categories";

/**
 * Photos that are not category or project photos, in one place.
 *
 * Camandioti has three usable photos of its own (Google Maps listing): the shop front by day and two
 * views of the showroom. The evening shop-front photo is left out (a person's face is visible
 * through the window). The six Instagram posts (2019-2020) are catalogue images, not photos of the
 * shop or of clients' homes: they live in /photos/work/catalog-*.webp and are labelled
 * "illustrative" wherever they appear (see isStock below). TODO(client): photos of finished work.
 */
export type Photo = { src: string; alt: Text; focus?: string };

/** Home opening: the showroom, the best room photo the store has (1200x1600, portrait). */
export const hero = {
  photo: {
    src: "/photos/shop/showroom-interior.webp",
    alt: {
      sq: "Showroom-i: mobilje televizori me dru të lehtë dhe të bardhë, tavolina të vogla, një vitrinë druri dhe një bibliotekë druri të errët",
      en: "The showroom: a light-wood and white TV unit, small tables, a wooden glass cabinet and a dark-wood wall unit",
    },
    focus: "50% 60%",
  } as Photo,
  /** The category the photo shows: the caption under it links there. */
  category: "dhoma-ndenje" as string | null,
  /** Not used ("split" hero). */
  portraits: [] as Photo[],
};

/** The shop. */
export const shop = {
  /** Shop front with the sign (showroom block on Home, About and Contact). */
  front: {
    src: "/photos/shop/storefront-day.webp",
    alt: {
      sq: "Dyqani nga rruga: tabela \"Mobileri Camandioti\" mbi vitrinën dhe shkrimi \"Camandioti, mobileri me porosi\" në xham",
      en: "The shop from the street: the \"Mobileri Camandioti\" sign above the window and \"Camandioti, mobileri me porosi\" lettered on the glass",
    },
    focus: "50% 45%",
  } as Photo,
  /** About page: the two inside views (the shop front follows in the showroom block). */
  showroom: [
    {
      src: "/photos/shop/showroom-interior.webp",
      alt: {
        sq: "Pjesa e gjatë e showroom-it, me mobilje televizori, tavolina të vogla, vitrina druri dhe një bibliotekë druri të errët",
        en: "The long part of the showroom, with a TV unit, small tables, wooden cabinets and a dark-wood wall unit",
      },
    },
    {
      src: "/photos/shop/showroom-dining.webp",
      alt: {
        sq: "Brenda showroom-it: tavolinë ngrënieje e bardhë me karrige të bardha dhe një vitrinë e bardhë, pranë xhamit nga rruga",
        en: "Inside the showroom: a white dining table with white chairs and a white glass cabinet by the street window",
      },
      focus: "40% 65%",
    },
  ] as Photo[],
  /** No workshop photos. */
  workshop: [] as Photo[],
};

/** No photo per process step (text only). */
export const processPhotos: (Photo | null)[] = [null, null, null];

/**
 * True when a photo is not the store's own (drives the "illustrative" notes): template stock and
 * the catalogue images from the store's Instagram.
 */
export function isStock(src: string) {
  return src.includes("/stock/") || src.includes("/catalog-");
}
