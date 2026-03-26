import { siteConfig } from "@/lib/config";

/**
 * Site footer with optional social links.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { social } = siteConfig;

  /** Build list of active social links */
  const socialLinks = [
    { name: "Instagram", url: social.instagram },
    { name: "Facebook", url: social.facebook },
    { name: "Pinterest", url: social.pinterest },
  ].filter((s) => s.url);

  return (
    <footer className="bg-charcoal text-cream py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Social links */}
        {socialLinks.length > 0 && (
          <div className="flex justify-center space-x-6 mb-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-300 hover:text-gold-100 transition-colors text-sm"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}

        <p className="text-sm text-gray-400">
          &copy; {currentYear} {siteConfig.siteName}. All rights reserved.
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Sun-kissed jewelry &amp; embroidery, handcrafted with tropical love
        </p>
      </div>
    </footer>
  );
}
