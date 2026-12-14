import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { site } from "@/content/site";
import { BlurTitle } from "@/components/motion/BlurTitle";
import { ContactForm } from "./ContactForm";
import { SectionHead } from "./SectionHead";

export function Contact({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const c = dict.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative px-gutter pb-24 pt-28 md:pb-36 md:pt-40">
      <SectionHead label={c.label} />
      <BlurTitle
        id="contact-title"
        className="mt-10 text-[clamp(2.75rem,8.5vw,8.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] wdth-condensed md:mt-14"
      >
        {c.title}
      </BlurTitle>

      <div className="mt-12 grid gap-16 md:mt-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-24">
        <div>
          <p className="mb-10 max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-snug text-paper/85">{c.intro}</p>
          <ContactForm dict={c.form} lang={lang} email={site.email} />
        </div>

        <aside className="self-end border-t border-line pt-6">
          <p className="label mb-5 text-mute">{c.directLabel}</p>
          <ul className="space-y-3">
            <li>
              <a href={`mailto:${site.email}`} className="link-line break-all text-[clamp(1.1rem,1.6vw,1.4rem)] font-medium">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line text-[clamp(1.1rem,1.6vw,1.4rem)] font-medium"
              >
                {site.linkedinLabel}
                <span className="sr-only"> ({dict.a11y.externalLink})</span>
              </a>
            </li>
          </ul>
          <p className="mt-8 text-sm text-mute">
            {site.city}, {lang === "fr" ? "Tunisie" : site.country}
          </p>
        </aside>
      </div>
    </section>
  );
}
