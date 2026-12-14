/**
 * Content types. Every piece of text on the site lives in typed files in
 * `src/content/`. Edit those files; components only read from them.
 */

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A string in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

export type ServiceId = "websites" | "seo" | "ecommerce" | "maintenance";

export interface Service {
  id: ServiceId;
  title: string;
  /** The client benefit, one short sentence. */
  benefit: string;
  includes: string[];
  stack: string[];
}

export interface ProcessStep {
  title: string;
  text: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

/** UI copy and section text for one language. */
export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogAlt: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    portraitAlt: string;
    externalLink: string;
  };
  nav: {
    menu: string;
    close: string;
    links: { href: string; label: string }[];
    localTime: string;
  };
  cta: {
    startProject: string;
    seeWork: string;
  };
  hero: {
    role: string;
    location: string;
    message: string;
  };
  statement: {
    label: string;
    text: string;
    sub: string;
    tagsLabel: string;
    tags: string[];
  };
  services: {
    label: string;
    title: string;
    aside: string;
    includesLabel: string;
    stackLabel: string;
    items: Service[];
  };
  projects: {
    label: string;
    title: string;
    aside: string;
    columns: { index: string; project: string; type: string; status: string };
    problem: string;
    built: string;
    stack: string;
    role: string;
    status: string;
    links: string;
    readCase: string;
    backToWork: string;
    nextProject: string;
    gallery: string;
  };
  ctaBand: {
    text: string;
  };
  experience: {
    label: string;
    title: string;
    /** Shown in orange after the title, like "TOUR '26" in the reference. */
    titleAccent: string;
    columns: { period: string; company: string; role: string; focus: string; status: string };
    current: string;
    past: string;
    companyProjectsTitle: string;
    companyProjectsColumns: { project: string; company: string; what: string; stack: string; link: string };
  };
  skills: {
    label: string;
    title: string;
    groups: SkillGroup[];
  };
  process: {
    label: string;
    title: string;
    steps: ProcessStep[];
  };
  about: {
    label: string;
    title: string;
    story: string[];
    educationLabel: string;
    education: { degree: string; school: string; year: string };
    languagesLabel: string;
    languages: { name: string; level: string }[];
    workStyle: string;
  };
  contact: {
    label: string;
    title: string;
    intro: string;
    directLabel: string;
    form: {
      name: string;
      company: string;
      companyOptional: string;
      email: string;
      service: string;
      servicePlaceholder: string;
      serviceOptions: { value: string; label: string }[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      notConfigured: string;
      rateLimited: string;
      errors: {
        name: string;
        email: string;
        service: string;
        message: string;
      };
    };
  };
  footer: {
    rights: string;
    note: string;
    backToTop: string;
  };
  notFound: {
    title: string;
    text: string;
    back: string;
  };
}

export type ProjectStatus = "production" | "live" | "development";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  /** "desktop" images span wide, "phone" images are tall and narrow. */
  kind: "desktop" | "phone" | "square";
}

export interface ProjectLink {
  label: Localized;
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  status: ProjectStatus;
  statusLabel: Localized;
  type: Localized;
  /** One-line summary, used in cards, meta descriptions and the index. */
  summary: Localized;
  problem: Localized;
  built: Localized<string[]>;
  stack: string[];
  role: Localized;
  platforms?: Localized;
  links: ProjectLink[];
  /** First image is the cover. */
  images: ProjectImage[];
  /** Accent used on the case-study page. */
  accent: string;
}

export interface Job {
  company: string;
  role: Localized;
  start: string; // YYYY-MM
  end: string | null; // null = present
  location: string;
  focus: Localized;
  stack: string[];
}

export interface CompanyProject {
  name: string;
  company: string;
  what: Localized;
  stack: string;
  link: string;
  /** Homepage screenshot shown on hover (desktop). Files live in public/images/company/. */
  image?: { src: string; width: number; height: number };
}
