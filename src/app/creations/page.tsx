"use client";

import { useState } from "react";
import JewelryCard from "@/components/JewelryCard";
import CategoryFilter from "@/components/CategoryFilter";
import { getPiecesByCategory, CreationCategory } from "@/data/jewelry";
import { FlowerDivider } from "@/components/FlowerDecorations";

/**
 * Creations gallery page with category filtering.
 * Client component because of the interactive filter state.
 */
export default function CreationsPage() {
  const [activeCategory, setActiveCategory] = useState<CreationCategory | undefined>(
    undefined
  );

  const pieces = getPiecesByCategory(activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page header */}
      <div className="text-center mb-10">
        <h1 className="font-serif text-4xl text-charcoal mb-3">Our Creations</h1>
        <FlowerDivider className="mb-4" />
        <p className="text-gray-500 max-w-xl mx-auto">
          Browse our sun-inspired collection of handmade jewelry and embroidery.
          Each piece is unique, crafted by hand with tropical flair.
        </p>
      </div>

      {/* Category filter */}
      <div className="mb-8">
        <CategoryFilter
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      {/* Gallery grid */}
      {pieces.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pieces.map((piece) => (
            <JewelryCard key={piece.id} piece={piece} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400 py-12">
          No creations in this category yet.
        </p>
      )}
    </div>
  );
}
