import { portfolio } from "@/content/portfolio";

/**
 * Single source of truth for the public site address and SEO constants.
 * Set NEXT_PUBLIC_SITE_URL in Vercel when a custom domain is added.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://redeat-kebede-portfolio.vercel.app").replace(/\/$/, "");

/** Index only production (and local builds); Vercel previews are noindex. */
export const isProduction = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

/** Bump when content changes meaningfully (used by the sitemap). */
export const CONTENT_UPDATED = "2026-12-17";

export const SEO_TITLE = `${portfolio.profile.name} — Full-Stack Developer in Virginia`;
export const SEO_DESCRIPTION =
  "Redeat Kebede is a full-stack developer in Virginia building fast, accessible web and mobile apps with Next.js, React, Node.js and PostgreSQL.";

/**
 * Her REAL public profiles (LinkedIn, GitHub, …) for structured data `sameAs`.
 * TODO(redeat): add the real URLs — never placeholders, or Google may link
 * her name to someone else's account.
 */
export const VERIFIED_PROFILES: string[] = [];

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Serialize JSON-LD safely (Next.js guide: escape `<`). */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
