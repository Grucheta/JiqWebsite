/**
 * Unit tests for the site configuration.
 *
 * Ensures the config file has all needed fields
 * so the site doesn't break if someone edits it.
 */
import { siteConfig } from "@/lib/config";

describe("siteConfig", () => {
  it("should have a non-empty siteName", () => {
    expect(siteConfig.siteName).toBeTruthy();
    expect(typeof siteConfig.siteName).toBe("string");
  });

  it("should have a tagline", () => {
    expect(siteConfig.tagline).toBeTruthy();
  });

  it("should have a description for SEO", () => {
    expect(siteConfig.description).toBeTruthy();
    expect(siteConfig.description.length).toBeGreaterThan(20);
  });

  it("should have a valid contact email format", () => {
    expect(siteConfig.contactEmail).toMatch(/.+@.+\..+/);
  });

  it("should have navigation links", () => {
    expect(siteConfig.navLinks.length).toBeGreaterThan(0);
    for (const link of siteConfig.navLinks) {
      expect(link.href).toBeTruthy();
      expect(link.label).toBeTruthy();
    }
  });

  it("should have a social media config object", () => {
    expect(siteConfig.social).toBeDefined();
    expect(typeof siteConfig.social.instagram).toBe("string");
    expect(typeof siteConfig.social.facebook).toBe("string");
    expect(typeof siteConfig.social.pinterest).toBe("string");
  });
});
