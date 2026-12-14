import { ImageResponse } from "next/og";
import { getDictionary, hasLocale, locales, defaultLocale } from "@/lib/i18n";
import { ogAsset, ogFonts, ogSize } from "@/lib/og";
import { site } from "@/content/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Oussama Chkir, Full Stack Web Developer";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : defaultLocale;
  const dict = getDictionary(lang);
  const [fonts, bg, portrait] = await Promise.all([ogFonts(), ogAsset("bg.jpg"), ogAsset("portrait.png")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#050505", fontFamily: "Archivo" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} width={1200} height={630} alt="" style={{ position: "absolute", inset: 0 }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={portrait} width={630} height={560} alt="" style={{ position: "absolute", right: -40, bottom: 0 }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.75) 45%, rgba(5,5,5,0) 75%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: 64, width: 760, height: "100%" }}>
          <div style={{ display: "flex", fontSize: 18, fontWeight: 500, color: "#8a8a8a", letterSpacing: 1 }}>
            {dict.hero.role.toUpperCase()} {"// "}{site.city.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 112, lineHeight: 0.85, letterSpacing: -4, color: "#fff" }}>
            <span style={{ fontWeight: 800 }}>{site.firstName}</span>
          </div>
          <div style={{ display: "flex", fontSize: 112, lineHeight: 0.95, letterSpacing: -4, color: "#fff", fontWeight: 200 }}>
            {site.lastName}
          </div>
          <div style={{ display: "flex", marginTop: "auto", fontSize: 30, lineHeight: 1.2, fontWeight: 500, color: "#fff", maxWidth: 640 }}>
            {dict.hero.message}
          </div>
          <div style={{ display: "flex", marginTop: 28 }}>
            <div style={{ display: "flex", background: "#f0611b", color: "#fff", borderRadius: 999, padding: "12px 26px", fontSize: 22, fontWeight: 500 }}>
              {dict.cta.startProject} →
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
