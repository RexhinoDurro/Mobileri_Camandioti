/**
 * English copy for Mobileri Camandioti, mirroring sq.ts (Albanian is the main language). Every fact
 * comes from /home/claude/mobileri/camandioti/FACTS.md: the Instagram bio ("over 20 years of
 * experience", "made-to-order furniture, classic and modern", "we work on customers' requests as they
 * wish"), the captions (colour, material and quality to your wishes), the Google Maps listing (address,
 * hours, 4.9 from 18 reviews) and the landmark from the Yellow Pages listing.
 * Tokens: {store}, {phone}, {street}, {city}, {categories}, {projects} are filled from the data
 * (src/lib/text.ts); {category}, {title}, {name}, {n}, {rating}, {count} by the component.
 * Nothing here states a price, a delivery time, a guarantee, a year or a material the store has not
 * stated itself.
 */
const en = {
  meta: {
    siteTitle: "{store} – made-to-order furniture, classic and modern, in Tirana",
    titleTemplate: "%s | {store}",
    description:
      "Sofas, armchairs, bookcases, tables and bedrooms made to order. Showroom on Rruga Sami Frashëri, Tirana. Message us on WhatsApp or call {phone}.",
    pageTitles: {
      products: "Made-to-order furniture: living rooms, bedrooms, dining tables and chairs",
      projects: "Our work",
      process: "How to order",
      about: "About us and the showroom on Rruga Sami Frashëri",
      contact: "Contact and quote request",
      privacy: "Privacy",
      notFound: "Page not found",
    },
  },
  nav: {
    products: "Products",
    projects: "Projects",
    process: "How we work",
    about: "About us",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    call: "Call",
    home: "Home",
    pages: "Pages",
    pauseStrip: "Pause the strip",
    playStrip: "Play the strip",
  },
  cta: {
    call: "Call {phone}",
    callShort: "Call",
    whatsapp: "Message us on WhatsApp",
    whatsappShort: "WhatsApp",
    seeWork: "See the products",
    quote: "Ask for a quote",
    form: "Fill in the form",
    directions: "Get directions",
  },
  /** WhatsApp messages (blueprint §10). Formal, short, gender-neutral. */
  wa: {
    general: "Hello! I'm looking at your website and would like information about furniture.",
    category: "Hello! I'm looking at the \"{category}\" page on your website. Could you give me information about the models and the price?",
    measure: "Hello! I'd like to order a piece of furniture. When can we talk?",
    visit: "Hello! I'd like to visit the showroom. Are you open today?",
    project: "Hello! I saw \"{title}\" on your website and would like something similar.",
    form: {
      intro: "Hello, I'm {name}.",
      categories: "I'm interested in",
      size: "Dimensions",
      city: "Area",
      when: "When",
      contact: "Contact me by",
      message: "Message",
    },
  },
  hero: {
    title: "Made-to-order furniture, classic and modern, in Tirana.",
    sub: "Sofas, armchairs, bookcases, tables and bedrooms. You choose the colour, the material and the quality; see the furniture in our showroom.",
    /** Words in the quiet fact line under the buttons. */
    hoursShort: "Mon–Sat 09:00–14:30, 16:00–21:00",
    rating: "{rating} on Google ({count} reviews)",
    see: "{category}: see more",
    stockNote: "Illustrative photo.",
  },
  strip: { label: "Materials we work with" },
  categories: {
    title: "What we make",
    sub: "Made-to-order furniture, in a classic or modern style.",
    more: "All products",
    see: "See",
    photos: "{n} photos",
  },
  products: {
    sub: "Made-to-order furniture, classic and modern: living rooms, bedrooms, dining tables and chairs.",
    /** Optional "made to measure or ready?" block (config.sections.madeOrReady). */
    madeOrReady: {
      title: "Made to order or from the showroom?",
      custom: { title: "Made to order", text: "Sofas, armchairs, bookcases and other furniture to your request: the model, the colour, the material and the quality as you wish." },
      ready: { title: "In the showroom", text: "Some pieces are on display in the showroom: see them and try them up close. Ask us what is available." },
    },
  },
  product: {
    breadcrumb: "Products",
    quote: "Ask for a quote",
    gallery: "From the showroom and the catalogue",
    gallerySub: "Open a photo to see it larger. Catalogue photos are marked illustrative.",
    options: "You choose",
    send: {
      title: "What to send us",
      sub: "With these details we understand sooner what you need.",
      items: [
        "A photo of the room or of the place where the furniture will go",
        "The approximate size of that place: width, depth and, where it matters, height",
        "The model, colour or material you like, even a photo from elsewhere",
      ],
    },
    faq: "Questions",
    others: "Other products",
    stockNote: "Photos marked illustrative show models from the catalogue we posted on Instagram, not photos of our own work.",
    illustrative: "Illustrative photo",
  },
  why: {
    title: "Why work with us",
    items: [
      { title: "More than 20 years' experience", text: "In the furniture trade, with classic and modern pieces." },
      { title: "Made to order, your way", text: "We work to your request: the model, the colour, the material and the quality." },
      { title: "A showroom on Rruga Sami Frashëri", text: "Opposite the Petro Nini Luarasi high school. See the furniture up close before you decide." },
    ],
  },
  projects: {
    title: "Recent work",
    sub: "Furniture we have made for our customers.",
    more: "All projects",
    filter: "Show",
    all: "All",
    render: "3D design",
    post: { instagram: "See the post on Instagram", facebook: "See the post on Facebook", tiktok: "See the video on TikTok" },
    similar: "I'd like something similar",
    empty: "No projects in this category yet.",
    stockNote: "Photos marked illustrative are not photos of our own work.",
  },
  process: {
    title: "How to order",
    sub: "Three steps, from the first message to the order.",
    more: "How to order, step by step",
    get: "You get",
    need: "We need",
    // Only what the store states (made to order; colour, material and quality to your wishes).
    // TODO(client): measuring visit, workshop, delivery, installation, timing: none stated yet.
    steps: [
      { title: "Tell us what you need", text: "Message us on WhatsApp, call or come to the showroom. A photo or the measurements of the room help.", get: "Information about the models", need: "A photo or the measurements" },
      { title: "Choose the model and the material", text: "Classic or modern. You choose the colour, the material and the quality.", get: "The piece the way you want it", need: "Your choices" },
      { title: "Confirm the order", text: "Once you agree on the model and the price, the furniture is made to order, just as you chose it.", get: "Your made-to-order furniture", need: "Your confirmation" },
    ],
    /** Optional facts about timing and payment (blueprint §6.3). Empty = hidden. */
    termsTitle: "Timing and payment",
    terms: [] as { k: string; v: string }[],
    action: "Message us",
  },
  materials: {
    title: "Materials and finishes",
    sub: "The materials we work with. See them in the showroom.",
  },
  reviews: {
    title: "What customers say",
    sub: "{rating} on Google from {count} reviews",
    source: "Google review",
    all: "Read all on Google",
  },
  visit: {
    title: "Come to the showroom",
    sub: "See the furniture on display up close and talk to us about the piece you need.",
    // Yellow Pages Albania and supernet.al. TODO(client): confirm the landmark.
    landmark: "Opposite the Petro Nini Luarasi high school",
  },
  about: {
    // TODO(client): founding year and the family story (the bio says "more than 20 years").
    story: [
      "{store} is a furniture shop with a showroom on Rruga Sami Frashëri, Tirana, opposite the Petro Nini Luarasi high school.",
      "We make furniture to order, classic and modern, with more than 20 years' experience in the furniture trade. We work on every request the way the customer wants it.",
    ],
    photosTitle: "The showroom",
    workshopTitle: "The workshop",
    factsTitle: "In brief",
    facts: [
      { k: "Showroom", v: "{street}, {city}" },
      { k: "Experience", v: "More than 20 years in furniture" },
      { k: "Style", v: "Classic and modern, made to order" },
      { k: "Google", v: "4.9 from 18 reviews" },
    ],
    follow: "Follow us",
  },
  closing: {
    title: "Tell us what furniture you need",
    sub: "Send us a photo, the measurements or a model you like. We'll contact you about the details.",
  },
  faq: {
    title: "Questions we hear often",
    items: [
      { q: "Where is the showroom?", a: "At {street}, {city}, opposite the Petro Nini Luarasi high school." },
      { q: "When are you open?", a: "Monday to Saturday 09:00–14:30 and 16:00–21:00; Sunday 09:00–14:30 and 17:00–21:00." },
      { q: "How much does it cost?", a: "It depends on the model, the material and the size. Tell us what you need and we'll let you know." },
    ],
  },
  contact: {
    title: "Contact",
    sub: "Message us, call or come to the showroom. For a quote, fill in the form below.",
    whatsapp: "WhatsApp",
    whatsappText: "Send us a photo, the measurements or a model you like.",
    phone: "Phone",
    phoneText: "Call during opening hours.",
    showroom: "Showroom",
    address: "Address",
    hours: "Hours",
    hoursValue: "Monday to Saturday 09:00 – 14:30 and 16:00 – 21:00, Sunday 09:00 – 14:30 and 17:00 – 21:00",
    days: { Monday: "Monday", Tuesday: "Tuesday", Wednesday: "Wednesday", Thursday: "Thursday", Friday: "Friday", Saturday: "Saturday", Sunday: "Sunday" },
    closed: "Closed",
    email: "Email",
    mapTitle: "{store} on Google Maps",
  },
  form: {
    title: "Ask for a quote",
    sub: "Fill in what you know; we'll clear up the rest on the phone.",
    name: "Full name",
    phone: "Phone (WhatsApp)",
    phonePrefix: "+355 ",
    need: "What do you need?",
    other: "Something else",
    size: "Approximate dimensions",
    sizeHint: "e.g. space for the sofa: 3.20 m × 2.00 m",
    files: "Floor plan or photo of the room",
    filesButton: "Choose files",
    filesNone: "No file chosen",
    filesHint: "Up to 3 files (jpg, png, heic, pdf), 10 MB in total.",
    city: "Area or town",
    cityHint: "e.g. Kombinat, Tirana",
    when: "When do you need it?",
    whenOptions: ["As soon as possible", "Within 1–2 months", "I'm getting the keys to a new home", "Just comparing prices"],
    contactBy: "How should we contact you?",
    contactOptions: ["WhatsApp", "Phone call", "Email"],
    addMessage: "Add a message",
    message: "Message",
    optional: "optional",
    submit: "Send request",
    sending: "Sending…",
    success: "Thank you, {name}. Your request has been sent.",
    successUrgent: "If it's urgent, message us on WhatsApp.",
    successReady: "Thank you, {name}. Your request is ready.",
    successWhatsapp: "We opened it in WhatsApp: press Send so it reaches us. You can send the photos in the same chat.",
    openChat: "Open the chat in WhatsApp",
    errorName: "Write your name so we know who to ask for.",
    errorPhone: "Write your phone number so we can contact you.",
    errorNeed: "Choose at least one option.",
    errorFiles: "The files are larger than 10 MB in total. Send them on WhatsApp instead.",
    errorFailed: "The request could not be sent. Message us on WhatsApp or call; nothing you wrote is lost.",
    orWhatsapp: "Or message us directly on WhatsApp",
    privacy: "We only use your details to reply to you.",
    privacyLink: "Privacy",
  },
  viewer: { open: "Open photo", close: "Close", prev: "Previous photo", next: "Next photo", of: "of" },
  heroes: {
    products: { title: "What we make", sub: "Made-to-order furniture, classic and modern, for the living room, the bedroom and the dining table." },
    projects: { title: "Our work", sub: "Furniture we have made for our customers." },
    process: { title: "How to order", sub: "Three steps, from the first message to the order." },
    about: { title: "About us", sub: "A furniture shop with a showroom on Rruga Sami Frashëri, Tirana, opposite the Petro Nini Luarasi high school." },
    contact: { title: "Contact", sub: "Message us, call or come to the showroom." },
  },
  footer: {
    lead: "Made-to-order furniture, classic and modern. Showroom on Rruga Sami Frashëri, Tirana.",
    products: "Products",
    visit: "Showroom",
    contact: "Contact",
    note: "Photos marked illustrative come from the catalogue we posted on Instagram.",
    rights: "All rights reserved.",
    privacy: "Privacy",
  },
  privacy: {
    title: "Privacy",
    body: [
      "When you send the request form, we receive your name, phone number, the furniture you're interested in, the measurements, the area, any files you attach and your message. We use them only to reply to your request and give you a quote.",
      "We don't sell or share your details with anyone else. You can ask us to delete them at any time by calling {phone}.",
      "If you choose WhatsApp, the message goes through WhatsApp under its own terms.",
      "The contact page shows a Google Maps map. Google may set its own cookies when you interact with it.",
    ],
  },
  notFound: { title: "This page doesn't exist", text: "The address may have changed.", back: "Go to the homepage" },
};

export type Dictionary = typeof en;
export default en;
