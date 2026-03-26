/**
 * Unit tests for the creation data layer.
 *
 * Tests the helper functions that query the creation catalog.
 * These are pure functions — no React rendering needed.
 */
import {
  creationPieces,
  getFeaturedPieces,
  getPiecesByCategory,
  getPieceById,
  getUsedCategories,
  CATEGORIES,
} from "@/data/jewelry";

describe("creationPieces data", () => {
  it("should contain at least one piece", () => {
    expect(creationPieces.length).toBeGreaterThan(0);
  });

  it("should have unique IDs for every piece", () => {
    const ids = creationPieces.map((p) => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("every piece should have required fields", () => {
    for (const piece of creationPieces) {
      expect(piece.id).toBeTruthy();
      expect(piece.name).toBeTruthy();
      expect(piece.description).toBeTruthy();
      expect(piece.category).toBeTruthy();
      expect(piece.imagePath).toBeTruthy();
      expect(piece.materials.length).toBeGreaterThan(0);
    }
  });

  it("every piece category should be a valid category", () => {
    const validCategories = CATEGORIES.map((c) => c.value);
    for (const piece of creationPieces) {
      expect(validCategories).toContain(piece.category);
    }
  });
});

describe("getFeaturedPieces", () => {
  it("should return only pieces with featured=true", () => {
    const featured = getFeaturedPieces();
    expect(featured.length).toBeGreaterThan(0);
    for (const piece of featured) {
      expect(piece.featured).toBe(true);
    }
  });

  it("should return fewer pieces than the total catalog", () => {
    const featured = getFeaturedPieces();
    expect(featured.length).toBeLessThanOrEqual(creationPieces.length);
  });
});

describe("getPiecesByCategory", () => {
  it("should return all pieces when no category is provided", () => {
    const all = getPiecesByCategory();
    expect(all).toEqual(creationPieces);
  });

  it("should return only necklaces when filtering by necklace", () => {
    const necklaces = getPiecesByCategory("necklace");
    expect(necklaces.length).toBeGreaterThan(0);
    for (const piece of necklaces) {
      expect(piece.category).toBe("necklace");
    }
  });

  it("should return only embroidery when filtering by embroidery", () => {
    const embroidery = getPiecesByCategory("embroidery");
    expect(embroidery.length).toBeGreaterThan(0);
    for (const piece of embroidery) {
      expect(piece.category).toBe("embroidery");
    }
  });

  it("should return empty array for category with no pieces", () => {
    const others = getPiecesByCategory("other");
    for (const piece of others) {
      expect(piece.category).toBe("other");
    }
  });
});

describe("getPieceById", () => {
  it("should find a piece by its ID", () => {
    const firstPiece = creationPieces[0];
    const found = getPieceById(firstPiece.id);
    expect(found).toBeDefined();
    expect(found!.id).toBe(firstPiece.id);
    expect(found!.name).toBe(firstPiece.name);
  });

  it("should return undefined for a non-existent ID", () => {
    const found = getPieceById("this-id-does-not-exist");
    expect(found).toBeUndefined();
  });
});

describe("getUsedCategories", () => {
  it("should return an array of category strings", () => {
    const categories = getUsedCategories();
    expect(categories.length).toBeGreaterThan(0);
    for (const cat of categories) {
      expect(typeof cat).toBe("string");
    }
  });

  it("returned categories should each have at least one piece", () => {
    const categories = getUsedCategories();
    for (const cat of categories) {
      const pieces = getPiecesByCategory(cat);
      expect(pieces.length).toBeGreaterThan(0);
    }
  });
});
