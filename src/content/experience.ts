import type { CompanyProject, Job } from "./types";

/** Work at companies, newest first. Dates are YYYY-MM; end: null means "present". */
export const jobs: Job[] = [
  {
    company: "Groupe EGB",
    role: { en: "Web Developer", fr: "Développeur Web" },
    start: "2026-11",
    end: null,
    location: "Sfax",
    focus: {
      en: "E-commerce sites with WordPress and WooCommerce. Server and website security. Support for the marketing team.",
      fr: "Sites e-commerce avec WordPress et WooCommerce. Sécurité des serveurs et des sites. Support de l’équipe marketing.",
    },
    stack: ["WordPress", "WooCommerce", "Security"],
  },
  {
    company: "Softtodo",
    role: { en: "Full Stack Developer", fr: "Développeur Full Stack" },
    start: "2025-08",
    end: "2026-06",
    location: "Tunisia",
    focus: {
      en: "Custom WordPress themes with ACF. TYPO3 sitepackages. Docker environments and performance.",
      fr: "Thèmes WordPress sur mesure avec ACF. Sitepackages TYPO3. Environnements Docker et performance.",
    },
    stack: ["WordPress", "ACF", "TYPO3", "Docker"],
  },
  {
    company: "Nehos Groupe",
    role: { en: "PHP Developer & Team Lead", fr: "Développeur PHP & Team Lead" },
    start: "2023-07",
    end: "2025-07",
    location: "Tunisia",
    focus: {
      en: "Custom WordPress and Next.js sites. PHP back ends. Server automation. Led the development team.",
      fr: "Sites WordPress et Next.js sur mesure. Back-ends PHP. Automatisation serveur. Direction de l’équipe de développement.",
    },
    stack: ["WordPress", "Next.js", "PHP", "Bash"],
  },
  {
    company: "Brainstorm Group",
    role: { en: "Front-end Developer", fr: "Développeur Front-end" },
    start: "2022-05",
    end: "2023-05",
    location: "Tunisia",
    focus: {
      en: "Turned UI/UX designs into responsive HTML, CSS and JavaScript.",
      fr: "Intégration de maquettes UI/UX en HTML, CSS et JavaScript responsive.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
  },
];

/**
 * Projects built while working at a company, grouped by company, newest company first.
 * `company` must match a `jobs[].company` above. Leave `link` empty ("") if there is no public URL.
 */
export const companyProjects: CompanyProject[] = [
  {
    name: "Alchary",
    company: "Groupe EGB",
    what: {
      en: "Helped build the online shop. Maintenance and security.",
      fr: "Participation au développement de la boutique en ligne. Maintenance et sécurité.",
    },
    stack: "WordPress · E-commerce",
    link: "https://alchary.fr/",
    image: { src: "/images/company/alchary.webp", width: 960, height: 456 },
  },
  {
    name: "Groupe EGB",
    company: "Groupe EGB",
    what: {
      en: "Maintenance and security of the company website.",
      fr: "Maintenance et sécurité du site de l’entreprise.",
    },
    stack: "WordPress",
    link: "https://groupe-egb.com/",
    image: { src: "/images/company/groupe-egb.webp", width: 960, height: 456 },
  },
  {
    name: "Degesa Fire Systems",
    company: "Softtodo",
    what: { en: "Built the website.", fr: "Développement du site." },
    stack: "WordPress",
    link: "https://www.degesa-fire-systems.de/",
    image: { src: "/images/company/degesa-fire-systems.webp", width: 960, height: 458 },
  },
  {
    name: "Meat 2000",
    company: "Softtodo",
    what: { en: "Helped build the website.", fr: "Participation au développement du site." },
    stack: "WordPress",
    link: "https://www.meat2000.de/",
    image: { src: "/images/company/meat-2000.webp", width: 960, height: 434 },
  },
  {
    name: "Tres Tapas",
    company: "Softtodo",
    what: { en: "Built the online shop.", fr: "Développement de la boutique en ligne." },
    stack: "WordPress · E-commerce",
    link: "https://tres-tapas.de/",
    image: { src: "/images/company/tres-tapas.webp", width: 960, height: 456 },
  },
  {
    name: "Korsch",
    company: "Softtodo",
    what: { en: "Built the website.", fr: "Développement du site." },
    stack: "WordPress",
    link: "https://www.korsch.com/",
    image: { src: "/images/company/korsch.webp", width: 960, height: 456 },
  },
  {
    name: "PlayPro",
    company: "Nehos Groupe",
    what: { en: "Built the website.", fr: "Développement du site." },
    stack: "WordPress",
    link: "https://playpro.fr/",
    image: { src: "/images/company/playpro.webp", width: 960, height: 457 },
  },
  {
    name: "Animation Événement",
    company: "Nehos Groupe",
    what: {
      en: "Helped the team build more than 1,000 pages.",
      fr: "Aide à l’équipe pour développer plus de 1 000 pages.",
    },
    stack: "Next.js",
    link: "https://animationevenement.com/",
    image: { src: "/images/company/animation-evenement.webp", width: 960, height: 456 },
  },
  {
    name: "1001 Food Trucks",
    company: "Nehos Groupe",
    what: {
      en: "Built the website and improved its SEO.",
      fr: "Développement du site et amélioration du SEO.",
    },
    stack: "Next.js · SEO",
    link: "https://www.1001foodtrucks.com/",
    image: { src: "/images/company/1001-food-trucks.webp", width: 960, height: 456 },
  },
  {
    name: "Toog Expertise",
    company: "Nehos Groupe",
    what: { en: "Built the website.", fr: "Développement du site." },
    stack: "WordPress",
    link: "https://toog-expertise.fr/",
    image: { src: "/images/company/toog-expertise.webp", width: 960, height: 456 },
  },
];
