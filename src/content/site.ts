/**
 * Business facts in one place, from /home/claude/mobileri/camandioti/FACTS.md (Google Maps listing,
 * shop sign, Instagram @mobileri.camandioti, Facebook, Yellow Pages Albania; read 4 Dec 2026).
 * Unknown values stay null: null hides them everywhere (never guess a fact).
 */
export type SocialId = "instagram" | "facebook" | "tiktok" | "pinterest" | "youtube" | "x" | "threads";

export const site = {
  /** The name on the shop sign and on Google Maps. */
  name: "Mobileri Camandioti",
  legalName: "Mobileri Camandioti",

  // TODO(client): the production domain. Until then the demo runs on the subdomain below.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://camandioti.direktmarketing.dev",

  contact: {
    /** Google Maps, Facebook and Yellow Pages all give this number. */
    phoneDisplay: "+355 69 208 4968",
    phoneHref: "tel:+355692084968",
    // TODO(client): confirm that +355 69 208 4968 is on WhatsApp (not stated anywhere yet).
    whatsapp: "355692084968",
    // TODO(client): qemalcaci@yahoo.com appears in the Yellow Pages and supernet.al listings, age
    // unknown. Hidden until the client confirms it.
    email: null as string | null,
  },

  address: {
    /** Google Maps: "Rr. Sami Frashëri, Nd. 48, Tiranë 1019". */
    street: "Rruga Sami Frashëri, Nd. 48",
    area: null as string | null,
    city: "Tiranë",
    postalCode: "1019" as string | null,
    country: "AL",
    /** The pin of the Maps listing (plus code 8R88+83 Tiranë). */
    lat: 41.3157633,
    lng: 19.8151666,
  },

  /**
   * Google Maps: Monday to Saturday 09:00-14:30 and 16:00-21:00; Sunday 09:00-14:30 and
   * 17:00-21:00. Two blocks per day (a midday break). The words on the page are in the
   * dictionaries (`contact.hoursValue`, `hero.hoursShort`).
   */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "14:30" },
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "16:00", closes: "21:00" },
    { days: ["Sunday"], opens: "09:00", closes: "14:30" },
    { days: ["Sunday"], opens: "17:00", closes: "21:00" },
  ] as { days: string[]; opens: string; closes: string }[],

  /** Google Maps, read 4 Dec 2026: 4.9 from 18 reviews (17 five-star, 1 four-star). */
  google: {
    rating: 4.9 as number | null,
    reviewCount: 18 as number | null,
    mapsUrl: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x135031c4860e0ca1:0x4a9e26cd99cc095a",
    embedUrl: "https://www.google.com/maps?q=41.3157633,19.8151666&z=17&output=embed",
  },

  /**
   * Accounts the store runs. TODO(client): a second Facebook page,
   * facebook.com/mobileri.camandioti.2025, seems newer; which page is current? Instagram has had
   * no new post since January 2020. Pinterest (saved pins only) is left out.
   */
  socials: [
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Mobileri.Camandiot/", handle: "Mobileri Camandioti" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/mobileri.camandioti/", handle: "@mobileri.camandioti" },
  ] as { id: SocialId; label: string; href: string; handle: string }[],

  // TODO(client): NIPT, or null to hide it.
  registration: null as string | null,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function social(id: SocialId) {
  return site.socials.find((s) => s.id === id) ?? null;
}

/** Street, area and city on one line. */
export function addressLine() {
  return [site.address.street, site.address.area, site.address.city].filter(Boolean).join(", ");
}
