import type { PhotoKey } from "./photos";

/** Single source of truth for the business details shown across the site. */
export const business = {
  name: "Kamso Beauty Salon",
  owner: "Chiamaka Kamso",
  tagline: "Your beauty is our top priority.",
  addressLines: [
    "13 Ezenwagbara Road, off Faulks Road,",
    "close to Ariaria Junction, Aba, 450102,",
    "Abia State, Nigeria.",
  ],
  address:
    "13 Ezenwagbara Road, off Faulks Road, close to Ariaria Junction, Aba, 450102, Abia State, Nigeria.",
  phoneDisplay: "+234 810 829 2577",
  phoneHref: "tel:+2348108292577",
  whatsappNumber: "2348108292577",
  email: "chiamakakamso@gmail.com",
  hours: [
    { days: "Monday – Saturday", time: "8:00 AM – 8:00 PM" },
    { days: "Sunday", time: "12:00 PM – 7:00 PM" },
  ],
  social: {
    instagram: { label: "Instagram", handle: "@kamsobeautysalon1", href: "https://www.instagram.com/kamsobeautysalon1/" },
    tiktok: { label: "TikTok", handle: "@kamsobeauty", href: "https://www.tiktok.com/@kamsobeauty" },
    facebook: {
      label: "Facebook",
      handle: "Kamso Beauty Salon",
      // No page address has been supplied yet, so this opens Facebook's search for the salon's page.
      href: "https://www.facebook.com/search/top?q=Kamso%20Beauty%20Salon%20Aba",
    },
  },
  reputation: {
    googleRating: "4.7",
    googleReviewCount: 22,
    facebookRecommendation: "100%",
  },
  /** Paste the salon's Google review link here to show a "Leave a Google review" button. */
  googleReviewUrl: "",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Kamso%20Beauty%20Salon%2C%2013%20Ezenwagbara%20Road%2C%20Aba",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=13%20Ezenwagbara%20Road%2C%20off%20Faulks%20Road%2C%20Aba%2C%20Abia%20State%2C%20Nigeria&z=16&output=embed",
} as const;

/** Builds a wa.me link, optionally with a pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${business.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const messages = {
  booking:
    "Hello Kamso Beauty Salon, I would like to make an appointment. Please tell me your available dates and prices.",
  service: (service: string) =>
    `Hello Kamso Beauty Salon, I would like to book ${service}. Please tell me your available dates and the price.`,
  price: (service: string) =>
    `Hello Kamso Beauty Salon, please can you tell me the price for ${service}?`,
  training:
    "Hello Kamso Beauty Salon, I would like to enquire about your beauty training academy. Please send me the details.",
  programme: (programme: string) =>
    `Hello Kamso Beauty Salon, I would like to enquire about your ${programme} training. Please send me the details.`,
  product: (product: string) =>
    `Hello Kamso Beauty Salon, do you have ${product} available? Please tell me the price.`,
  products:
    "Hello Kamso Beauty Salon, I would like to ask about the beauty products you have available and their prices.",
  feedback: "Hello Kamso Beauty Salon, I would like to share feedback about my visit.",
} as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/academy", label: "Academy" },
  { to: "/products", label: "Products" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export type Service = { name: string; description: string; photo: PhotoKey };
export type ServiceCategory = { id: string; title: string; intro: string; services: Service[] };

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    title: "Hair Styling & Braiding",
    intro:
      "Neat partings, comfortable tension and styles finished with care, from classic braids to locs and natural hair.",
    services: [
      { name: "Knotless Braids", photo: "knotless-long", description: "Lightweight braids that start flat at the root for a natural look and a comfortable, flexible finish." },
      { name: "Box Braids", photo: "box-braids-smile", description: "Timeless square-parted braids in the length and size you choose, finished neatly from root to tip." },
      { name: "Ghana Weaving", photo: "ghana-weaving", description: "Sleek, raised cornrows shaped close to the scalp in straight-back or creative patterns." },
      { name: "Butterfly Locks", photo: "butterfly-locs", description: "Soft, textured locs with a relaxed, looped finish that gives a full and carefree look." },
      { name: "Micro & Mini Locks", photo: "mini-locs", description: "Fine, delicate locs installed with patience and precision for a versatile, long-term style." },
      { name: "Temporary & Permanent Dreadlocks", photo: "dreadlocks", description: "Choose a temporary loc style for a new look, or begin and maintain permanent dreadlocks with us." },
      { name: "Kinky Hairstyles", photo: "kinky-twists", description: "Kinky twists and textured styles that celebrate volume, movement and natural-looking texture." },
      { name: "Miracle Curls", photo: "curls", description: "Bouncy, defined curls with a soft, glossy finish for a fresh and feminine look." },
      { name: "Natural Hair Management", photo: "natural-afro", description: "Gentle washing, detangling, treatment and styling to keep your natural hair healthy and manageable." },
    ],
  },
  {
    id: "wigs",
    title: "Wigs & Weaves",
    intro:
      "Wigs made to suit you and installed to sit naturally, plus weaves fitted securely and blended with care.",
    services: [
      { name: "Custom Wig Making", photo: "wig-making", description: "A wig constructed for you, shaped to your preferred style, length and fullness." },
      { name: "Wig Installation", photo: "wig-afro", description: "Your wig fitted, secured and styled so it sits comfortably and looks natural." },
      { name: "Closure Venting", photo: "wig-comb", description: "Hair hand-tied onto closure lace, strand by strand, for a realistic parting and hairline." },
      { name: "Weave Installation", photo: "long-curls", description: "Weaves installed neatly and securely, then blended and styled for a smooth finish." },
    ],
  },
  {
    id: "beauty",
    title: "Nails, Lashes & Beauty",
    intro:
      "The finishing touches: well-shaped nails, fuller lashes, defined brows and makeup for every occasion.",
    services: [
      { name: "Acrylic Nails", photo: "nails-acrylic", description: "Strong acrylic extensions shaped to your preferred length and finished in your chosen colour or design." },
      { name: "Gel Polish", photo: "nails-gel", description: "Glossy gel colour cured under a lamp for a smooth, chip-resistant finish." },
      { name: "Cluster Lashes", photo: "lashes-cluster", description: "Lash clusters applied for instant fullness and length, ideal for events and special occasions." },
      { name: "Eyelash Extensions", photo: "lashes-ext", description: "Individual extensions applied lash by lash for a fuller look, from natural to dramatic." },
      { name: "Microblading", photo: "brows", description: "Fine, hair-like strokes that define and fill the brows for a naturally fuller shape." },
      { name: "Professional Makeup", photo: "makeup-artist", description: "Makeup applied to suit your features and occasion, from soft everyday looks to full glam." },
    ],
  },
];

export const popularServices: Service[] = [
  { name: "Knotless Braids", photo: "braids-dark", description: "Lightweight, natural-looking braids with a comfortable finish." },
  { name: "Ghana Weaving", photo: "cornrows-studio", description: "Sleek cornrows in straight-back or creative patterns." },
  { name: "Wig Installation", photo: "wig-afro-2", description: "Wigs fitted and styled to sit naturally and securely." },
  { name: "Acrylic Nails", photo: "nails-glitter", description: "Shaped, strengthened and finished in your chosen design." },
  { name: "Eyelash Extensions", photo: "lashes-close", description: "Fuller lashes applied carefully, lash by lash." },
  { name: "Professional Makeup", photo: "afro-makeup", description: "Flawless makeup for everyday, events and celebrations." },
];

export const academyProgrammes: { name: string; description: string; photo: PhotoKey }[] = [
  { name: "Hair Braiding", photo: "braiding-hands", description: "Parting, gripping and finishing techniques for braided styles." },
  { name: "Wig Making", photo: "wig-making", description: "How to construct a wig from preparation through to finishing." },
  { name: "Wig Installation", photo: "wig-curly", description: "Fitting, securing and styling wigs for a natural result." },
  { name: "Locks", photo: "ponytail", description: "Installing and maintaining loc styles with neatness and care." },
  { name: "Nail Technology", photo: "nails-tech", description: "Nail preparation, shaping, acrylic application and gel polish." },
  { name: "Eyelash Extensions", photo: "lashes-apply", description: "Safe, precise lash application and client care." },
  { name: "Microblading", photo: "microblading", description: "Brow mapping and stroke technique for defined brows." },
  { name: "Makeup", photo: "makeup-mirror", description: "Skin preparation, colour matching and complete makeup looks." },
  { name: "Hair Product Formulation", photo: "hair-bottles", description: "How hair care products are formulated and prepared." },
];

export const products: { name: string; description: string; photo: PhotoKey }[] = [
  { name: "Hair Extensions", photo: "hair-bundles", description: "Extensions for braids, weaves and wigs in a choice of textures and lengths." },
  { name: "X-Pression Hair", photo: "stylist-africa", description: "Popular braiding hair for box braids, knotless braids, twists and more." },
  { name: "Hair Food", photo: "hair-food", description: "Nourishing creams to moisturise the scalp and keep hair soft and manageable." },
  { name: "Anti-Dandruff Products", photo: "shampoo", description: "Care products that help soothe the scalp and reduce flaking." },
  { name: "Hair-Growth Products", photo: "hair-oil", description: "Oils and treatments made to support healthy-looking, stronger hair." },
];

export const reasons = [
  { title: "Professional service", text: "Skilled hands and a professional approach from the moment you arrive." },
  { title: "Attention to detail", text: "Clean partings, even lengths and a finish that is checked before you leave." },
  { title: "Clean, comfortable space", text: "A tidy, welcoming salon where you can sit back and relax." },
  { title: "Friendly customer care", text: "We listen, advise honestly and treat every client with patience." },
  { title: "Beautiful, neat results", text: "Styles that look polished on day one and continue to look good." },
  { title: "Trusted in Aba", text: "Years of experience serving customers in Aba and its surroundings." },
] as const;

export const reviewThemes = [
  { title: "Professional service", text: "Clients highlight the professional way they are received and attended to." },
  { title: "Patience and attention to detail", text: "Feedback often mentions the care and patience taken over each style." },
  { title: "Clean salon environment", text: "The salon is regularly described as clean and comfortable." },
  { title: "Value for money", text: "Customers feel the results are worth what they pay." },
  { title: "Neat and reliable results", text: "Neat finishing and dependable results are a recurring theme." },
] as const;

export const galleryCategories = ["Braids", "Wigs", "Natural", "Locs", "Nails", "Lashes", "Makeup", "Salon"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export const galleryItems: { photo: PhotoKey; category: GalleryCategory }[] = [
  { photo: "hero-braids", category: "Braids" },
  { photo: "afro-glam", category: "Natural" },
  { photo: "nails-glitter", category: "Nails" },
  { photo: "butterfly-locs", category: "Locs" },
  { photo: "makeup-artist", category: "Makeup" },
  { photo: "ghana-weaving", category: "Braids" },
  { photo: "wig-afro", category: "Wigs" },
  { photo: "lashes-ext", category: "Lashes" },
  { photo: "braiding-salon", category: "Salon" },
  { photo: "box-braids-smile", category: "Braids" },
  { photo: "natural-afro", category: "Natural" },
  { photo: "dreadlocks", category: "Locs" },
  { photo: "nails-acrylic", category: "Nails" },
  { photo: "braids-beads", category: "Braids" },
  { photo: "afro-makeup", category: "Makeup" },
  { photo: "salon-pink", category: "Salon" },
  { photo: "knotless-long", category: "Braids" },
  { photo: "curly-afro", category: "Natural" },
  { photo: "wig-making", category: "Wigs" },
  { photo: "lashes-cluster", category: "Lashes" },
  { photo: "braids-dark", category: "Braids" },
  { photo: "mini-locs", category: "Locs" },
  { photo: "nails-rings", category: "Nails" },
  { photo: "bantu-knots", category: "Natural" },
  { photo: "makeup-mirror", category: "Makeup" },
  { photo: "braids-outdoor", category: "Braids" },
  { photo: "wig-afro-2", category: "Wigs" },
  { photo: "braiding-client", category: "Salon" },
  { photo: "kinky-twists", category: "Locs" },
  { photo: "braids-grey", category: "Braids" },
  { photo: "afro-outdoor", category: "Natural" },
  { photo: "nails-show", category: "Nails" },
  { photo: "lashes-close", category: "Lashes" },
  { photo: "cornrows-studio", category: "Braids" },
  { photo: "makeup-trad", category: "Makeup" },
  { photo: "wig-curly", category: "Wigs" },
  { photo: "braids-updo", category: "Braids" },
  { photo: "afro-studio", category: "Natural" },
  { photo: "nails-gel", category: "Nails" },
  { photo: "stylist-africa", category: "Salon" },
  { photo: "braids-sky", category: "Braids" },
  { photo: "bantu-back", category: "Natural" },
  { photo: "braids-blonde", category: "Braids" },
  { photo: "ponytail", category: "Braids" },
];

export const contactServiceOptions = [
  ...serviceCategories.flatMap((c) => c.services.map((s) => s.name)),
  "Beauty Academy Training",
  "Beauty Products",
  "Something else",
];
