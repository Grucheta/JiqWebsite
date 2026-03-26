import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/config";
import { FlowerDivider } from "@/components/FlowerDecorations";

export const metadata: Metadata = {
  title: "Contact",
};

/**
 * Contact page with a simple form.
 */
export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl text-charcoal mb-4 text-center">
        Contact
      </h1>
      <FlowerDivider className="mb-6" />
      <p className="text-center text-gray-500 mb-10 max-w-xl mx-auto">
        Have a question, want a custom piece, or just want to say hello?
        Drop us a message — we&apos;d love to hear from you!
      </p>

      <ContactForm recipientEmail={siteConfig.contactEmail} />

      {/* Direct email fallback */}
      <div className="text-center mt-12 text-sm text-gray-400">
        <p>
          You can also write directly to{" "}
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="text-gold-600 hover:text-gold-800 underline"
          >
            {siteConfig.contactEmail}
          </a>
        </p>
      </div>
    </div>
  );
}
