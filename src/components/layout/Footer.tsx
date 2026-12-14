import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { site } from "@/content/site";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-line px-gutter pb-8 pt-12">
      <div
        aria-hidden="true"
        className="flex justify-between whitespace-nowrap text-[16.4vw] leading-[0.8] wdth-condensed tracking-[-0.045em] text-paper/[0.06] select-none"
      >
        <span data-text={site.firstName} className="font-extrabold before:content-[attr(data-text)]" />
        <span data-text={site.lastName} className="font-extralight before:content-[attr(data-text)]" />
      </div>
      <div className="mt-10 flex flex-col gap-6 text-sm text-mute md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <p>
            © {site.name}. {dict.footer.rights}
          </p>
          <p>{dict.footer.note}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={`mailto:${site.email}`} className="link-line text-paper">
              Email
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link-line text-paper">
              LinkedIn<span className="sr-only"> ({dict.a11y.externalLink})</span>
            </a>
          </li>
          <li>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-line text-paper">
              GitHub<span className="sr-only"> ({dict.a11y.externalLink})</span>
            </a>
          </li>
          <li>
            <a href={`/${lang}#top`} className="link-line text-paper">
              {dict.footer.backToTop} ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
