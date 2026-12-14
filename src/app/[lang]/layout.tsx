import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";
import { baseMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const archivo = Archivo({
  subsets: ["latin"], // covers English and French (é, à, ç, œ…)
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const base = baseMetadata(lang);
  return {
    ...base,
    title: { default: getDictionary(lang).meta.title, template: `%s · ${site.name}` },
  };
}

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint, so reveal states never flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-svh antialiased">
        <a
          href="#main"
          className="sr-only z-[200] rounded-full bg-paper px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {dict.a11y.skipToContent}
        </a>
        <SmoothScroll />
        <Cursor />
        <Header
          lang={lang}
          nav={dict.nav}
          cta={dict.cta}
          a11y={dict.a11y}
          email={site.email}
          linkedin={site.linkedin}
        />
        {children}
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
