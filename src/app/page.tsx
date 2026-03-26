import Link from "next/link";
import JewelryCard from "@/components/JewelryCard";
import { getFeaturedPieces } from "@/data/jewelry";
import { siteConfig } from "@/lib/config";
import { FloralBackground, FlowerDivider } from "@/components/FlowerDecorations";

/**
 * Home page — hero section with floral accents + featured creations.
 */
export default function HomePage() {
  const featured = getFeaturedPieces();

  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="relative bg-gradient-to-b from-sand-50 via-gold-50 to-ocean-50 py-20 sm:py-32">
        <FloralBackground />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-gold-700 mb-6 tracking-wide">
            {siteConfig.siteName}
          </h1>
          <FlowerDivider className="mb-6" />
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {siteConfig.tagline}
          </p>
          <Link
            href="/creations"
            className="inline-block bg-ocean-500 text-white px-8 py-3 rounded-full hover:bg-ocean-600 transition-colors font-medium text-sm uppercase tracking-wide"
          >
            Explore Creations
          </Link>
        </div>
      </section>

      {/* ─── Featured Creations ─── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-3xl text-center text-charcoal mb-2">
          Featured Creations
        </h2>
        <FlowerDivider className="mb-4" />
        <p className="text-center text-gray-500 mb-10">
          Sun-kissed favorites, handmade with tropical inspiration
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((piece) => (
            <JewelryCard key={piece.id} piece={piece} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/creations"
            className="text-ocean-500 hover:text-ocean-600 underline underline-offset-4 font-medium"
          >
            View all creations &rarr;
          </Link>
        </div>
      </section>

      {/* ─── Short About Teaser ─── */}
      <section className="bg-gradient-to-b from-white to-sand-50 py-16">
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl text-charcoal mb-4">
            Made with Sunshine & Passion
          </h2>
          <FlowerDivider className="mb-6" />
          <p className="text-gray-600 leading-relaxed mb-6">
            Inspired by warm Thai beaches and tropical blooms, every piece is
            one of a kind — designed and assembled by hand with carefully
            selected materials. From delicate jewelry to beautiful embroidery,
            discover the story behind each sun-kissed creation.
          </p>
          <Link
            href="/about"
            className="text-gold-600 hover:text-gold-800 underline underline-offset-4 font-medium"
          >
            Learn more &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
