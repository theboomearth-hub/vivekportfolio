/**
 * Central site URL configuration.
 *
 * Set `NEXT_PUBLIC_SITE_URL` in your host (Netlify → Site settings → Environment
 * variables) to the fully-qualified origin the site is actually served from.
 * Falls back to the live Netlify host so canonicals, sitemap, and OG images
 * always resolve — never to a non-existent domain. This is also the URL on the résumé.
 *
 * Examples:
 *   NEXT_PUBLIC_SITE_URL="https://vivekanand.dev"
 *   NEXT_PUBLIC_SITE_URL="https://vivekdesign.netlify.app"
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://vivekdesign.netlify.app"
).replace(/\/$/, "");

/**
 * The headline and experience line, kept identical to the résumé PDF (Dec 2026:
 * "Head of Design | Senior Product Designer | Senior Lead UX Designer", "10 years").
 * Recruiters read the site next to the résumé and LinkedIn, so change all three together.
 */
export const HEADLINE = "Head of Design · Senior Product Designer";
export const EXPERIENCE = "10 years";

/** Résumé PDF in /public. Shared by the navbar, footer, contact and résumé pages. */
export const RESUME_HREF = "/Vivekanand_Choudhari-ProductDesigner.pdf";

export const CONTACT_EMAIL = "vivekanand.design@gmail.com";

/** Cal.com / Calendly / other booking URL. Falls back to mailto on the contact page. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";
