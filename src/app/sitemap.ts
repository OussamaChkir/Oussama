import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { locales } from "@/content/types";
import { getSiteUrl } from "@/content/site";

/** Update when you change the content, so search engines know to recrawl. */
const LAST_UPDATED = "2026-12-13";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const paths = ["", ...projects.map((p) => `/work/${p.slug}`)];

  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${base}/${lang}${path}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((l) => [l, `${base}/${l}${path}`]),
          ["x-default", `${base}/en${path}`],
        ]),
      },
    })),
  );
}
