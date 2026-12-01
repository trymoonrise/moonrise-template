/**
 * Single source of business truth for this brochure template.
 * Moonrise generation overwrites this file (and matching HTML hooks) per business.
 * Keep keys stable — worker/template-fill.js depends on them.
 */

export const siteData = {
  brand: {
    name: "Your Business",
    shortName: "Business",
    legalName: "Your Business",
    logoText: "Business",
    logoUrl: "",
    category: "Local business",
    description: "A local business ready to welcome customers.",
  },
  contact: {
    phone: "",
    phoneTel: "",
    email: "",
    address: "",
    mapsUrl: "",
    mapsEmbedUrl: "",
    website: "",
  },
  hero: {
    headline: "Your neighborhood business, ready for customers.",
    image: "assets/hero-barber-1600.jpg",
    imageSrcset:
      "assets/hero-barber-800.jpg 800w, assets/hero-barber-1200.jpg 1200w, assets/hero-barber-1600.jpg 1600w",
    imageAlt: "Business storefront",
    ctaLabel: "Contact us",
    ctaHref: "#visit",
  },
  theme: {
    primary: "#0a0a0a",
    hero: "#0a0a0a",
  },
  seo: {
    title: "Your Business",
    description: "A local business ready to welcome customers.",
    origin: "",
    ogImage: "assets/og.jpg",
    geoRegion: "",
    geoPlacename: "",
    latitude: "",
    longitude: "",
  },
  hours: [],
  visitInfo: "Visit us during open hours. Call ahead if you need a specific time.",
  services: [
    {
      id: "service-1",
      title: "Primary service",
      label: "Primary service",
      eyebrow: "Popular",
      image: "assets/services/haircut.jpg",
      copy: "Tell customers what you do best.",
      points: ["Clear offer", "Local expertise", "Easy to book"],
    },
    {
      id: "service-2",
      title: "Second service",
      label: "Second service",
      eyebrow: "Also offered",
      image: "assets/services/fade.jpg",
      copy: "Add another service customers ask about.",
      points: ["Helpful option", "Fair timing", "Friendly visit"],
    },
    {
      id: "service-3",
      title: "Third service",
      label: "Third service",
      eyebrow: "Extras",
      image: "assets/services/beard.jpg",
      copy: "A third way you help people in your area.",
      points: ["Trusted work", "Simple process", "Local care"],
    },
  ],
  gallery: [
    { src: "assets/gallery-hero.jpg", alt: "Business highlight", wide: true },
    { src: "assets/services/haircut.jpg", alt: "Service detail" },
    { src: "assets/services/fade.jpg", alt: "Service detail" },
    { src: "assets/services/beard.jpg", alt: "Service detail" },
    { src: "assets/services/styling.jpg", alt: "Service detail" },
  ],
  reviews: {
    heading: "Reviews",
    lead: "What customers say about this business.",
    mapsCtaLabel: "Open on Google Maps",
    items: [],
  },
  faq: [
    {
      question: "How do I get in touch?",
      answer: "Use the phone number or visit details on this page.",
    },
    {
      question: "Where are you located?",
      answer: "See the address and map in the Visit section.",
    },
    {
      question: "What are your hours?",
      answer: "Hours are listed under Location & hours when available.",
    },
    {
      question: "Do you take walk-ins?",
      answer: "Call ahead when you can. Walk-ins depend on the day.",
    },
  ],
};

/** Drawer looks up by service id. */
export const services = Object.fromEntries(
  (siteData.services || []).map((item) => [
    item.id,
    {
      title: item.title,
      eyebrow: item.eyebrow || "",
      image: item.image || "",
      copy: item.copy || "",
      points: Array.isArray(item.points) ? item.points : [],
    },
  ])
);

export default siteData;
