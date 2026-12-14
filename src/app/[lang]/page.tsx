import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { alternatesFor, jsonLdString, personJsonLd } from "@/lib/seo";
import { Hero } from "@/components/hero/Hero";
import { Statement } from "@/components/sections/Statement";
import { Services } from "@/components/sections/Services";
import { CtaBand } from "@/components/sections/CtaBand";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: { absolute: dict.meta.title },
    description: dict.meta.description,
    alternates: alternatesFor(lang),
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(personJsonLd(lang)) }} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero dict={dict} />
        <Statement dict={dict} />
        <Services dict={dict} />
        <CtaBand text={dict.ctaBand.text} button={dict.cta.startProject} href="#contact" />
        <Projects dict={dict} lang={lang} />
        <Experience dict={dict} lang={lang} />
        <Skills dict={dict} />
        <Process dict={dict} />
        <About dict={dict} />
        <Contact dict={dict} lang={lang} />
      </main>
    </>
  );
}
