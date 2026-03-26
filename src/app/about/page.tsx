import type { Metadata } from "next";
import { FlowerDivider, FloralBackground } from "@/components/FlowerDecorations";

export const metadata: Metadata = {
  title: "About",
};

/**
 * About page — tells the story behind the creations.
 * Edit the text below to personalize!
 */
export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl text-charcoal mb-4 text-center">
        About
      </h1>
      <FlowerDivider className="mb-8" />

      <div className="prose prose-lg mx-auto text-gray-600 space-y-6">
        <p>
          Welcome to my creative world! Inspired by the warm beaches of
          Thailand, tropical flowers, and endless sunshine — I create handmade
          jewelry and embroidery that carry a touch of summer wherever you go.
        </p>

        <h2 className="font-serif text-2xl text-charcoal mt-8">My Passion</h2>
        <p>
          I&apos;ve always been fascinated by pearls, stones, natural materials,
          and the delicate art of needlework. The colors of the ocean, golden
          sand, and exotic blooms inspire every piece. What started as a simple
          hobby blossomed into a true passion: creating sun-kissed jewelry and
          embroidery that bring joy to those who wear and display them.
        </p>

        <h2 className="font-serif text-2xl text-charcoal mt-8">My Approach</h2>
        <p>
          Each piece is designed and assembled by hand with the greatest care.
          I personally select every material for its quality and beauty. No mass
          production — every creation is unique, just like the person it&apos;s
          made for.
        </p>

        <h2 className="font-serif text-2xl text-charcoal mt-8">Materials</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Natural freshwater pearls</li>
          <li>Semi-precious stones</li>
          <li>Swarovski crystals</li>
          <li>Sterling silver &amp; gold-plated findings</li>
          <li>Quality threads &amp; cords</li>
          <li>Natural materials (wood, cotton, leather)</li>
          <li>Fine embroidery threads (cotton, silk)</li>
          <li>Natural linen &amp; fabric</li>
        </ul>

        <div className="relative bg-gradient-to-r from-sand-50 to-ocean-50 rounded-lg p-6 mt-8">
          <p className="text-gold-800 italic text-center font-serif">
            &ldquo;Every creation carries a ray of sunshine, born from the heart.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}
