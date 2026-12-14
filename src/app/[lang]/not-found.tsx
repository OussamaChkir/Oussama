import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { getDictionary, hasLocale, defaultLocale } from "@/lib/i18n";

export default async function NotFound() {
  const value = await rootLang();
  const lang = value && hasLocale(value) ? value : defaultLocale;
  const dict = getDictionary(lang);
  return (
    <main id="main" className="flex min-h-svh flex-col justify-center px-gutter py-32">
      <p className="label text-mute">{"// 404"}</p>
      <h1 className="mt-6 text-[clamp(3rem,12vw,11rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.05em] wdth-condensed">
        {dict.notFound.title}
      </h1>
      <p className="mt-6 max-w-[40ch] text-lg text-paper/80">{dict.notFound.text}</p>
      <Link href={`/${lang}`} className="pill pill-light mt-10 self-start">
        {dict.notFound.back}
      </Link>
    </main>
  );
}
