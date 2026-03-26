/**
 * Creation data model and catalog.
 *
 * This is the single source of truth for all creations displayed on the site.
 * To add a new piece, simply add a new entry to the `creationPieces` array.
 * Images go in /public/images/ and are referenced by filename.
 */

/** Category a creation belongs to */
export type CreationCategory = "necklace" | "bracelet" | "earring" | "ring" | "embroidery" | "other";

/** A single creation */
export interface CreationPiece {
  /** Unique identifier (used as URL slug) */
  id: string;
  /** Display name */
  name: string;
  /** Short description of the piece */
  description: string;
  /** Category for filtering */
  category: CreationCategory;
  /** Path to the image relative to /public (e.g. "/images/bracelet-1.jpg") */
  imagePath: string;
  /** Whether to feature this piece on the home page */
  featured: boolean;
  /** Materials used */
  materials: string[];
}

/**
 * All available categories with their display labels.
 */
export const CATEGORIES: { value: CreationCategory; label: string }[] = [
  { value: "necklace", label: "Necklaces" },
  { value: "bracelet", label: "Bracelets" },
  { value: "earring", label: "Earrings" },
  { value: "ring", label: "Rings" },
  { value: "embroidery", label: "Embroidery" },
  { value: "other", label: "Other" },
];

/**
 * The creation catalog — add your pieces here!
 *
 * HOW TO ADD A NEW PIECE:
 * 1. Put your image in /public/images/
 * 2. Add a new object below following the same structure
 * 3. Set featured: true if you want it on the home page
 */
export const creationPieces: CreationPiece[] = [
  {
    id: "freshwater-pearl-necklace",
    name: "Freshwater Pearl Necklace",
    description:
      "A delicate necklace made of natural freshwater pearls, strung on a golden wire.",
    category: "necklace",
    imagePath: "/images/placeholder-necklace.jpg",
    featured: true,
    materials: ["Freshwater pearls", "Gold wire"],
  },
  {
    id: "turquoise-bracelet",
    name: "Turquoise Bracelet",
    description:
      "Adjustable natural turquoise stone bracelet with a sterling silver clasp.",
    category: "bracelet",
    imagePath: "/images/placeholder-bracelet.jpg",
    featured: true,
    materials: ["Turquoise", "Sterling silver"],
  },
  {
    id: "swarovski-crystal-earrings",
    name: "Swarovski Crystal Earrings",
    description:
      "Dangling earrings adorned with iridescent Swarovski crystals.",
    category: "earring",
    imagePath: "/images/placeholder-earring.jpg",
    featured: true,
    materials: ["Swarovski crystals", "Stainless steel"],
  },
  {
    id: "copper-wire-ring",
    name: "Copper Wire Ring",
    description:
      "Handcrafted twisted copper wire ring with a small amethyst stone.",
    category: "ring",
    imagePath: "/images/placeholder-ring.jpg",
    featured: false,
    materials: ["Copper", "Amethyst"],
  },
  {
    id: "bohemian-macrame-necklace",
    name: "Bohemian Macramé Necklace",
    description:
      "Natural cotton macramé necklace with a moonstone pendant.",
    category: "necklace",
    imagePath: "/images/placeholder-necklace-2.jpg",
    featured: false,
    materials: ["Natural cotton", "Moonstone"],
  },
  {
    id: "wooden-bead-bracelet",
    name: "Wooden Bead Bracelet",
    description:
      "Stretchy bracelet made of hand-painted wooden beads in pastel tones.",
    category: "bracelet",
    imagePath: "/images/placeholder-bracelet-2.jpg",
    featured: false,
    materials: ["Wood", "Acrylic paint"],
  },
  {
    id: "wildflower-embroidery-hoop",
    name: "Wildflower Embroidery Hoop",
    description:
      "A beautiful hand-embroidered wildflower bouquet on natural linen, framed in a wooden hoop.",
    category: "embroidery",
    imagePath: "/images/placeholder-embroidery.jpg",
    featured: true,
    materials: ["Linen", "Cotton thread", "Wooden hoop"],
  },
  {
    id: "rose-garden-embroidery",
    name: "Rose Garden Embroidery",
    description:
      "Delicate rose garden pattern embroidered with silk threads on cream fabric.",
    category: "embroidery",
    imagePath: "/images/placeholder-embroidery-2.jpg",
    featured: false,
    materials: ["Silk thread", "Cream fabric"],
  },
];

// ---------------------------------------------------------------------------
// Helper functions to query the catalog
// ---------------------------------------------------------------------------

/** Get all featured pieces (for the home page) */
export function getFeaturedPieces(): CreationPiece[] {
  return creationPieces.filter((piece) => piece.featured);
}

/** Get all pieces, optionally filtered by category */
export function getPiecesByCategory(category?: CreationCategory): CreationPiece[] {
  if (!category) return creationPieces;
  return creationPieces.filter((piece) => piece.category === category);
}

/** Find a single piece by its ID (slug) */
export function getPieceById(id: string): CreationPiece | undefined {
  return creationPieces.find((piece) => piece.id === id);
}

/** Get all unique categories that have at least one piece */
export function getUsedCategories(): CreationCategory[] {
  const used = new Set(creationPieces.map((p) => p.category));
  return CATEGORIES.filter((c) => used.has(c.value)).map((c) => c.value);
}
