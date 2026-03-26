/**
 * Site-wide configuration.
 * Change these values to personalize the website.
 */

export const siteConfig = {
  /** Name displayed in the header and meta tags */
  siteName: "JIQ",

  /** Tagline shown on the hero section */
  tagline: "Sun-kissed jewelry & embroidery, handcrafted with tropical love",

  /** Short description for SEO */
  description:
    "Discover unique handmade jewelry and embroidery inspired by Thai beaches, tropical flowers, and summer sunshine. Necklaces, bracelets, earrings, rings, and beautiful embroidered pieces — all crafted with passion.",

  /** Contact email (used on the contact page) */
  contactEmail: "contact@jiq-creations.com",

  /** Social media links (leave empty string to hide) */
  social: {
    instagram: "",
    facebook: "",
    pinterest: "",
  },

  /** Navigation links */
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/creations", label: "Creations" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;
