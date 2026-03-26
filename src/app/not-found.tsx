import type { Metadata } from "next";
import Link from "next/link";
import { FlowerIcon } from "@/components/FlowerDecorations";

export const metadata: Metadata = {
  title: "Page Not Found",
};

/**
 * Custom 404 page.
 */
export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <FlowerIcon className="w-12 h-12 text-rose-200 mx-auto mb-4" />
      <h1 className="font-serif text-6xl text-gold-600 mb-4">404</h1>
      <p className="text-lg text-gray-600 mb-8">
        Oops! This page doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="inline-block bg-gold-600 text-white px-6 py-3 rounded-full hover:bg-gold-700 transition-colors font-medium text-sm uppercase tracking-wide"
      >
        Back to Home
      </Link>
    </div>
  );
}
