import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";
import { hasLocale, locales, defaultLocale } from "@/lib/i18n";
import { ogAsset, ogFonts, ogSize } from "@/lib/og";
import { site } from "@/content/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study by Oussama Chkir";

const covers: Record<string, string> = {
  nutrika: "nutrika-home.jpg",
  athletx: "athletx-progress.jpg",
  woolympus: "woolympus-gameplay.jpg",
};

export async function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: raw, slug } = await params;
  const lang = hasLocale(raw) ? raw : defaultLocale;
  const project = getProject(slug) ?? projects[0];
  const coverFile = covers[project.slug];
  const [fonts, bg, cover] = await Promise.all([
    ogFonts(),
    ogAsset("bg.jpg"),
    coverFile ? ogAsset(coverFile) : Promise.resolve(null),
  ]);
  const phone = project.images[0].kind === "phone";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#050505", fontFamily: "Archivo" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} width={1200} height={630} alt="" style={{ position: "absolute", inset: 0, opacity: 0.55 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,5,5,0.2), rgba(5,5,5,0.9))" }} />
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt=""
            width={phone ? 250 : 620}
            height={phone ? 540 : 340}
            style={{
              position: "absolute",
              right: 56,
              top: phone ? 45 : 145,
              borderRadius: phone ? 28 : 6,
              border: "1px solid rgba(255,255,255,0.15)",
              objectFit: "cover",
            }}
          />
        )}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: 64, width: phone ? 820 : 560, height: "100%" }}>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 500, color: "#8a8a8a", letterSpacing: 1 }}>
            {project.type[lang].toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: phone ? 140 : 104, lineHeight: 0.85, letterSpacing: -5, color: "#fff", fontWeight: 800 }}>
            {project.name.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 28, lineHeight: 1.25, fontWeight: 500, color: "#fff" }}>
            {project.summary[lang]}
          </div>
          <div style={{ display: "flex", marginTop: "auto", fontSize: 20, color: "#f0611b", fontWeight: 500 }}>
            {project.statusLabel[lang]} {"// "}{site.name}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
