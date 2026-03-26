import Image from "next/image";
import { CreationPiece } from "@/data/jewelry";

/**
 * Card component for displaying a single creation.
 * Used in both the home page (featured) and the gallery page.
 */
interface JewelryCardProps {
  piece: CreationPiece;
}

export default function JewelryCard({ piece }: JewelryCardProps) {
  return (
    <article className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {/* Image container with fixed aspect ratio */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Image
          src={piece.imagePath}
          alt={piece.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Text content */}
      <div className="p-4">
        <h3 className="font-serif text-lg text-charcoal mb-1">{piece.name}</h3>
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{piece.description}</p>

        {/* Material tags */}
        <div className="flex flex-wrap gap-1">
          {piece.materials.map((material) => (
            <span
              key={material}
              className="text-xs bg-gold-50 text-gold-800 px-2 py-0.5 rounded-full"
            >
              {material}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
