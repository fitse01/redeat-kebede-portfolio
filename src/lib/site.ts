import { links, portfolio } from "@/content/portfolio";

/**
 * Single source of truth for the public site address and SEO constants.
 * Set NEXT_PUBLIC_SITE_URL in Vercel when a custom domain is added.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://redeat-kebede-portfolio.vercel.app").replace(/\/$/, "");

/** Index only production (and local builds); Vercel previews are noindex. */
export const isProduction = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

/** Bump when content changes meaningfully (used by the sitemap). */
export const CONTENT_UPDATED = "2026-12-25";

export const SEO_TITLE = `${portfolio.profile.name} | Full-Stack Developer in Virginia`;
export const SEO_DESCRIPTION =
  "Redeat Kebede is a full-stack developer in Virginia building web apps with React, Node.js, Express and MySQL, including AI chat, e-commerce and management systems.";

/** Her real public profiles, used for structured data `sameAs`. */
export const VERIFIED_PROFILES: string[] = [links.github, links.linkedin, links.telegram];

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Serialize JSON-LD safely (Next.js guide: escape `<`). */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
