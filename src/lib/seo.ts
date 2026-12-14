import type { Metadata } from "next";
import { getSiteUrl, site } from "@/content/site";
import { getDictionary, localeNames, locales, type Locale } from "@/lib/i18n";
import { projects } from "@/content/projects";

/** Absolute URL for a locale-relative path ("" for the home page, "/work/nutrika", …). */
export function absoluteUrl(locale: Locale, path = ""): string {
  return `${getSiteUrl()}/${locale}${path}`;
}

/** Canonical + hreflang links for a page that exists in every language. */
export function alternatesFor(locale: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = absoluteUrl(l, path);
  languages["x-default"] = absoluteUrl("en", path);
  return { canonical: absoluteUrl(locale, path), languages };
}

export function baseMetadata(locale: Locale, path = ""): Metadata {
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(getSiteUrl()),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: alternatesFor(locale, path),
    authors: [{ name: site.name, url: site.linkedin }],
    creator: site.name,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: localeNames[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeNames[l].og),
      url: absoluteUrl(locale, path),
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: { index: true, follow: true },
  };
}

/** Escapes "<" so a JSON-LD payload can never close its script tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function personJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  const url = absoluteUrl(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${getSiteUrl()}/#person`,
        name: site.name,
        givenName: site.firstName,
        familyName: site.lastName,
        jobTitle: dict.hero.role,
        description: dict.hero.message,
        url,
        image: `${getSiteUrl()}${site.portrait.src}`,
        email: `mailto:${site.email}`,
        sameAs: [site.linkedin, site.github],
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressCountry: site.countryCode,
        },
        knowsLanguage: ["ar", "fr", "en"],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Institut Polytechnique Privé des Sciences Avancées de Sfax (IPSAS)",
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: dict.about.education.degree,
        },
        knowsAbout: dict.skills.groups.flatMap((g) => g.items),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${getSiteUrl()}/#service`,
        name: `${site.name} · ${dict.hero.role}`,
        description: dict.meta.description,
        url,
        image: `${getSiteUrl()}${site.portrait.src}`,
        email: site.email,
        founder: { "@id": `${getSiteUrl()}/#person` },
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressCountry: site.countryCode,
        },
        availableLanguage: ["Arabic", "French", "English"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: dict.services.title,
          itemListElement: dict.services.items.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.benefit },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${getSiteUrl()}/#website`,
        url: getSiteUrl(),
        name: site.name,
        inLanguage: locale,
        publisher: { "@id": `${getSiteUrl()}/#person` },
      },
    ],
  };
}

export function projectJsonLd(locale: Locale, slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return null;
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.name,
        description: project.summary[locale],
        url: absoluteUrl(locale, `/work/${project.slug}`),
        image: project.images.map((i) => `${getSiteUrl()}${i.src}`),
        inLanguage: locale,
        creator: { "@id": `${getSiteUrl()}/#person` },
        keywords: project.stack.filter((s) => !s.startsWith("[")).join(", "),
        sameAs: project.links.map((l) => l.href),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: absoluteUrl(locale) },
          { "@type": "ListItem", position: 2, name: dict.projects.title, item: `${absoluteUrl(locale)}#work` },
          { "@type": "ListItem", position: 3, name: project.name, item: absoluteUrl(locale, `/work/${project.slug}`) },
        ],
      },
    ],
  };
}
