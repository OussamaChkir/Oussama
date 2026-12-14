"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, otherLocale, type Locale } from "@/lib/i18n";

/** Links to the same page in the other language. */
export function LangSwitch({ lang, label, className = "" }: { lang: Locale; label: string; className?: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const target = otherLocale(lang);
  const href = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${target}`);

  return (
    <Link
      href={href}
      hrefLang={target}
      className={`label min-h-10 items-center gap-1 px-1 ${className || "inline-flex"}`}
    >
      <span className="text-paper">{localeNames[lang].short}</span>
      <span className="text-mute">/</span>
      <span className="text-mute transition-colors hover:text-paper">{localeNames[target].short}</span>
      {/* Spoken name keeps the visible "EN / FR" and adds what the link does. */}
      <span lang={target} className="sr-only">
        {" "}
        {label}
      </span>
    </Link>
  );
}
