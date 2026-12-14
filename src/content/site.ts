/**
 * Facts about you that do not change between languages.
 * Only public information goes here.
 */
export const site = {
  name: "Oussama Chkir",
  firstName: "Oussama",
  lastName: "Chkir",
  email: "oussama501chkir@gmail.com",
  linkedin: "https://www.linkedin.com/in/oussama-chkir",
  linkedinLabel: "linkedin.com/in/oussama-chkir",
  github: "https://github.com/OussamaChkir",
  city: "Sfax",
  country: "Tunisia",
  countryCode: "TN",
  /** IANA time zone used by the live clock in the header. */
  timeZone: "Africa/Tunis",
  timeZoneLabel: "GMT+1",
  /** Year I started building for companies (shown as "since 2021"). */
  careerStartYear: 2021,
  portrait: {
    src: "/images/oussama-chkir-portrait.webp",
    width: 1800,
    height: 1600,
  },
  heroBackground: "/images/hero-streaks.webp",
} as const;

/**
 * The public URL of the site, used for canonical links, hreflang, the sitemap
 * and Open Graph. Set NEXT_PUBLIC_SITE_URL once you buy your domain.
 * Until then, Vercel's production URL is used automatically.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
