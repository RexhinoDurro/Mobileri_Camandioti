import type { Text } from "./categories";

/**
 * Google reviews quoted on the site, word for word (blueprint §2.6).
 *
 * Reviews ONLY from FACTS.md (real texts from the Google Maps listing), with
 * the reviewer's first name and initial as Google shows it, the stars and the month and year.
 * `lang` is the language the review is written in; never translate it silently (if an English
 * version is needed, add " (përkthyer)" / "(translated)" yourself). Fewer than 3 = no reviews
 * block anywhere. The template ships empty: never invent or paraphrase a review.
 */
export type Review = { name: string; lang: "sq" | "en"; text: string; stars: number; date: Text | null };

/**
 * Camandioti, Google Maps (read 4 Dec 2026, FACTS.md): 4.9 from 18 reviews. Quoted as written, in
 * the language they were written in. Reviewers who may be family (Tsamantioti, Caci) are left out.
 * Google shows only relative dates ("11 months ago", "4 years ago"), so no month is given.
 * Stars: 17 of the 18 reviews are five-star; the one four-star review is not among these texts as
 * far as FACTS.md shows (TODO(client): check the stars against the listing before launch).
 */
export const reviews: Review[] = [
  {
    name: "Enkel",
    lang: "sq",
    text: "Këtu kam gjetur gjithçka që më nevojitej për shtëpinë. Çmimet janë konkurruese dhe shërbimi shumë korrekt.",
    stars: 5,
    date: null,
  },
  {
    name: "Dorofei R.",
    lang: "en",
    text: "Genuinely an excellent service and quality products. One of the few furniture stores that I heavily recommend in Tirana.",
    stars: 5,
    date: null,
  },
  {
    name: "Fidel G.",
    lang: "sq",
    text: "Vlerësimet më të mira! Shërbim i shpejtë dhe korrekt!",
    stars: 5,
    date: null,
  },
];
