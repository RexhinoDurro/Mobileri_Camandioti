import type { Locale } from "@/i18n/config";

/**
 * Product categories. Each one gets its own page at /[lang]/products/[slug], a tile on the home
 * and Products pages and a choice in the quote form.
 *
 * Camandioti (FACTS.md): made-to-order furniture, classic and modern (Instagram bio, window
 * lettering "mobileri me porosi"). What they show: corner sofas and armchairs, coffee tables and
 * bookcases (Instagram posts 2019-2020), bedroom furniture (Instagram post), dining tables and chairs
 * (showroom photos). Kitchens, wardrobes, office furniture and doors are not stated: left out
 * (TODO(client)). No category has three photos of the store's own yet: the Instagram catalogue images
 * are used, labelled "illustrative" (TODO(client): photos of finished work per category).
 * Options are only what the store's own captions say.
 */
export type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Category = {
  /** URL segment: lowercase Albanian, hyphens ("kuzhina", "dhoma-gjumi"). */
  slug: string;
  /** Plural name: tile, H1, filter chip, form choice ("Kuzhina" / "Kitchens"). */
  title: Text;
  /** Singular, for one project's caption ("Kuzhinë, Astir" / "Kitchen, Astir"). */
  item: Text;
  /** <title> and description lead: the search phrase ("Kuzhina me porosi në Tiranë"). */
  seoTitle: Text;
  /** One line under the tile (4-10 words). */
  short: Text;
  /** One or two sentences under the H1, from facts. */
  intro: Text;
  /** Tile and page-opening photo (landscape 4:3 preferred; portrait works). */
  photo: string;
  photoAlt: Text;
  /** Focal point for the crop, e.g. "50% 60%". */
  focus?: string;
  /** "You choose": what the customer picks, ONLY as the store states it. Empty hides the block. */
  options: { k: Text; v: Text }[];
  /** "What to send us": overrides the dictionary's three generic items for this category. */
  send?: List;
  /** Extra photos besides the category's projects (e.g. showroom displays of this category). */
  gallery: { src: string; alt: Text; focus?: string }[];
  /** Only questions with a known answer; fewer than 3 hides the block. */
  faqs: { q: Text; a: Text }[];
};

const ill = { sq: " (foto ilustruese)", en: " (illustrative photo)" };

export const categories: Category[] = [
  {
    slug: "dhoma-ndenje",
    title: { sq: "Dhoma ndenjeje", en: "Living rooms" },
    item: { sq: "Dhomë ndenjeje", en: "Living room" },
    seoTitle: { sq: "Divanë, kolltukë dhe biblioteka me porosi në Tiranë", en: "Sofas, armchairs and bookcases made to order in Tirana" },
    short: { sq: "Divanë këndorë, kolltukë, tavolina mesi dhe biblioteka.", en: "Corner sofas, armchairs, coffee tables and bookcases." },
    intro: {
      sq: "Divanë dhe kolltukë këndorë, tavolina mesi dhe biblioteka, në stil klasik ose modern. Ngjyrën, materialin dhe cilësinë i zgjidhni sipas dëshirës suaj.",
      en: "Corner sofas and armchairs, coffee tables and bookcases, in a classic or modern style. You choose the colour, the material and the quality.",
    },
    photo: "/photos/work/catalog-corner-sofa-grey.webp",
    photoAlt: { sq: "Divan këndor gri me një skaj të rrumbullakët dhe jastëkë me motive" + ill.sq, en: "A grey corner sofa with a rounded end and patterned cushions" + ill.en },
    focus: "45% 60%",
    options: [
      { k: { sq: "Stili", en: "Style" }, v: { sq: "Klasik ose modern", en: "Classic or modern" } },
      { k: { sq: "Divanët dhe kolltukët", en: "Sofas and armchairs" }, v: { sq: "Ngjyra, materiali dhe cilësia sipas dëshirës suaj", en: "Colour, material and quality as you wish" } },
      { k: { sq: "Tavolinat e mesit", en: "Coffee tables" }, v: { sq: "Dizajne të shumëllojshme, sipas dëshirës suaj", en: "Many designs, to your wishes" } },
      { k: { sq: "Bibliotekat", en: "Bookcases" }, v: { sq: "Shumë modele, klasike dhe moderne", en: "Many models, classic and modern" } },
    ],
    gallery: [
      {
        src: "/photos/shop/showroom-interior.webp",
        alt: { sq: "Në showroom: mobilje televizori, tavolina të vogla, vitrina druri dhe një bibliotekë druri të errët", en: "In the showroom: a TV unit, small tables, wooden cabinets and a dark-wood wall unit" },
        focus: "50% 70%",
      },
      { src: "/photos/work/catalog-corner-sofa-grey.webp", alt: { sq: "Divan këndor gri me një skaj të rrumbullakët" + ill.sq, en: "A grey corner sofa with a rounded end" + ill.en }, focus: "40% 60%" },
      { src: "/photos/work/catalog-corner-sofa-red-leather.webp", alt: { sq: "Divan këndor i kuq me veshje që shkëlqen, me këmbë metalike, dhe një tavolinë mesi" + ill.sq, en: "A glossy red corner sofa on metal legs, with a coffee table" + ill.en }, focus: "50% 55%" },
      { src: "/photos/work/catalog-wall-unit-library.webp", alt: { sq: "Bibliotekë muri gri e çelët me dyer xhami dhe sirtarë të errët, pranë një kolltuku" + ill.sq, en: "A light-grey wall unit with glass doors and dark drawers, beside an armchair" + ill.en }, focus: "45% 50%" },
      { src: "/photos/work/catalog-coffee-table.webp", alt: { sq: "Tavolinë mesi e ulët, e bardhë dhe e zezë, me dy nivele, përpara një oxhaku" + ill.sq, en: "A low two-level coffee table in white and black, in front of a fireplace" + ill.en }, focus: "55% 70%" },
      { src: "/photos/work/catalog-bookcase-wall.webp", alt: { sq: "Raft librash me kuti druri të vendosura në mur" + ill.sq, en: "Wooden box shelves for books on a wall" + ill.en } },
    ],
    faqs: [],
  },
  {
    slug: "dhoma-gjumi",
    title: { sq: "Dhoma gjumi", en: "Bedrooms" },
    item: { sq: "Dhomë gjumi", en: "Bedroom" },
    seoTitle: { sq: "Dhoma gjumi me porosi në Tiranë", en: "Bedroom furniture made to order in Tirana" },
    short: { sq: "Mobilje dhome gjumi në ngjyra të shumëllojshme.", en: "Bedroom furniture in a wide range of colours." },
    intro: {
      sq: "Mobilje për dhomën e gjumit, me porosi, në ngjyra të shumëllojshme dhe në stil klasik ose modern.",
      en: "Bedroom furniture made to order, in a wide range of colours and in a classic or modern style.",
    },
    photo: "/photos/work/catalog-bedroom-white.webp",
    photoAlt: { sq: "Dhomë gjumi e bardhë: krevat me kokë të kapitonuar, komodina dhe një komo me sirtarë" + ill.sq, en: "A white bedroom: a bed with a quilted headboard, bedside tables and a chest of drawers" + ill.en },
    focus: "60% 60%",
    options: [
      { k: { sq: "Stili", en: "Style" }, v: { sq: "Klasik ose modern", en: "Classic or modern" } },
      { k: { sq: "Ngjyrat", en: "Colours" }, v: { sq: "Të shumëllojshme", en: "A wide range" } },
    ],
    gallery: [],
    faqs: [],
  },
  {
    slug: "tavolina-karrige",
    title: { sq: "Tavolina dhe karrige", en: "Dining tables and chairs" },
    item: { sq: "Tavolinë dhe karrige", en: "Dining set" },
    seoTitle: { sq: "Tavolina ngrënieje dhe karrige në Tiranë", en: "Dining tables and chairs in Tirana" },
    short: { sq: "Tavolina ngrënieje dhe karrige, disa prej tyre në showroom.", en: "Dining tables and chairs, some on display in the showroom." },
    intro: {
      sq: "Tavolina ngrënieje dhe karrige. Disa modele i gjeni të ekspozuara në showroom-in tonë në Rrugën Sami Frashëri; për të tjerat na pyesni.",
      en: "Dining tables and chairs. Some models are on display in our showroom on Rruga Sami Frashëri; ask us about others.",
    },
    photo: "/photos/shop/showroom-dining.webp",
    photoAlt: { sq: "Në showroom: tavolinë ngrënieje e bardhë me karrige të bardha dhe ndenjëse gri", en: "In the showroom: a white dining table with white chairs with grey seats" },
    focus: "40% 68%",
    options: [],
    gallery: [],
    faqs: [],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string, locale: Locale) {
  return getCategory(slug)?.title[locale] ?? slug;
}
