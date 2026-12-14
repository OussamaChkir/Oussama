# Oussama Chkir — Portfolio

Personal site for Oussama Chkir, Full Stack Web Developer in Sfax, Tunisia.
English and French, with a contact form, case-study pages and scroll and
cursor animations.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 ·
GSAP (ScrollTrigger, SplitText) · Lenis · Motion · OGL (WebGL hero effect) ·
Resend (email) · Zod.

---

## 1. Run it locally

Requirements: Node.js 20.9 or newer, npm.

```bash
npm install
cp .env.example .env.local   # optional: only needed for the contact form
npm run dev                  # http://localhost:3000 (redirects to /en or /fr)
```

Other scripts:

| Command          | What it does                                   |
| ---------------- | ---------------------------------------------- |
| `npm run build`  | Production build (also type-checks)            |
| `npm run start`  | Serves the production build                    |
| `npm run lint`   | ESLint                                         |

## 2. Environment variables

All are optional. The site works without them; only the form needs Resend.

| Variable               | Purpose                                                                                                              |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | Sends contact-form messages. Without it, the form says it is not connected yet and shows your email.                 |
| `CONTACT_TO_EMAIL`     | Inbox for messages. Defaults to the email in `src/content/site.ts`.                                                   |
| `CONTACT_FROM_EMAIL`   | Sender. Default `Portfolio <onboarding@resend.dev>` (Resend test sender).                                            |
| `NEXT_PUBLIC_SITE_URL` | Public URL for canonical links, hreflang, sitemap and OG images. On Vercel it falls back to the production `*.vercel.app` URL. |

> **Resend test sender:** while `CONTACT_FROM_EMAIL` uses `onboarding@resend.dev`,
> Resend only delivers to the email address of your Resend account. Sign up to
> Resend with the address you want messages sent to, or verify a domain (step 5).

## 3. Edit the content

All text and project data live in typed files. TypeScript points out anything missing.

| File                                    | What's inside                                                          |
| --------------------------------------- | ---------------------------------------------------------------------- |
| `src/content/site.ts`                   | Name, email, LinkedIn, GitHub, city, time zone, portrait path           |
| `src/content/dictionaries/en.ts`, `fr.ts` | Every piece of page text, per language (hero, services, process, about, form…) |
| `src/content/projects.ts`               | Nutrika, Athletx, Woolympus: problem, what was built, stack, links, screenshots |
| `src/content/experience.ts`             | Jobs and the company-projects table                                     |
| `src/app/sitemap.ts`                    | `LAST_UPDATED` date: change it when you update content                 |

**Images:** project screenshots go in `public/images/projects/` (WebP), and are listed
in `projects.ts` with their real width and height. The hero uses
`public/images/oussama-chkir-portrait.webp` and `public/images/hero-streaks.webp`.
Social-share images are generated from the copies in `src/assets/og/` (JPG/PNG,
because the OG renderer can't read WebP).

**Placeholders:** text in `[SQUARE BRACKETS]` is shown on purpose until you
replace it. Search the project for `[` in `src/content/`.

## 4. Deploy on Vercel

1. Push the project to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New… → Project** → import the repository.
   Vercel detects Next.js; keep the default build settings.
3. In **Settings → Environment Variables**, add `RESEND_API_KEY`
   (and `CONTACT_TO_EMAIL` if needed) for **Production** and **Preview**.
   Leave `NEXT_PUBLIC_SITE_URL` empty for now.
4. Click **Deploy**. The site is live at `https://<project>.vercel.app`.
   Canonical links, the sitemap and OG images use that address automatically.
5. Check: `/en`, `/fr`, `/sitemap.xml`, `/robots.txt`, a case study, and send
   yourself a test message from the form.

Every push to the main branch deploys again. Other branches get preview URLs.

## 5. When you buy your domain

1. Vercel → Project → **Settings → Domains** → add `yourname.com` (and `www`),
   then set the DNS records Vercel shows at your registrar.
2. Set `NEXT_PUBLIC_SITE_URL=https://yourname.com` in Environment Variables and
   **redeploy**, so canonical URLs, hreflang and the sitemap use the new domain.
3. Optional, for a professional sender: in Resend → **Domains**, add the domain,
   create the DNS records it lists, then set
   `CONTACT_FROM_EMAIL="Portfolio <hello@yourname.com>"` and redeploy.
4. Add the domain to [Google Search Console](https://search.google.com/search-console)
   and submit `https://yourname.com/sitemap.xml`.

## 6. How it's built

```
src/
  app/[lang]/            Pages per language (root layout, home, case studies, 404, OG images)
  app/actions/contact.ts Server action: validation, spam checks, Resend
  proxy.ts               Sends "/" to /en or /fr from the browser language
  components/hero/       Hero, intro timeline, WebGL liquid effect (OGL)
  components/sections/   One file per home section
  components/motion/     Reusable animations (BlurTitle, LinesReveal, Rows, Parallax…)
  content/               All text and data (see above)
  lib/                   i18n, SEO helpers (metadata, JSON-LD), GSAP and Lenis setup
```

- **SEO:** metadata per page and language, `hreflang` + `x-default`, sitemap,
  robots, generated OG images, JSON-LD (`Person`, `ProfessionalService`,
  `WebSite`, `CreativeWork` and breadcrumbs on case studies).
- **Motion:** only `transform` and `opacity` are animated. Text splitting and
  scroll effects are set up lazily, about one screen before they are needed.
  Everything is readable without JavaScript and with *Reduce motion* turned on.
  The WebGL effect only loads on desktop with a mouse, after the page is idle.
- **Contact form spam protection:** hidden honeypot field, minimum fill time,
  per-IP rate limit (4 per 10 minutes, per server instance), and a limit on links.

## 7. Lighthouse (production build, local)

| Page                 | Device  | Performance | Accessibility | Best practices | SEO |
| -------------------- | ------- | ----------- | ------------- | -------------- | --- |
| `/en`, `/fr`         | Mobile  | 96–99       | 100           | 100            | 100 |
| Case studies         | Mobile  | 96–99       | 100           | 100            | 100 |
| `/en`, case study    | Desktop | 100         | 100           | 100            | 100 |

Scores vary a few points between runs. Re-check after deploying with
[PageSpeed Insights](https://pagespeed.web.dev/).
