import type { Project } from "./types";

/**
 * Case studies, in display order.
 * Text is written in both languages next to each other so a project is edited in one place.
 * Images live in /public/images/projects. The first image is the cover.
 */
export const projects: Project[] = [
  {
    slug: "nutrika",
    name: "Nutrika",
    status: "production",
    statusLabel: { en: "In production", fr: "En production" },
    type: { en: "Web app · Food scanner", fr: "Application web · Scanner alimentaire" },
    accent: "#F47B2A",
    summary: {
      en: "Scan a food barcode and get its nutrition facts and a health score in seconds.",
      fr: "Scannez le code-barres d’un aliment et obtenez ses valeurs nutritionnelles et un score santé en quelques secondes.",
    },
    problem: {
      en: "Food labels are hard to read in a shop aisle. Shoppers need a fast, clear answer: is this product good for me?",
      fr: "Les étiquettes sont difficiles à lire en magasin. Les clients veulent une réponse rapide et claire : ce produit est-il bon pour moi ?",
    },
    built: {
      en: [
        "Barcode scanning that returns nutrition information and a health score.",
        "A scoring algorithm written in TypeScript.",
        "A bilingual site (French and English) with an SEO and content strategy.",
        "CI/CD, multi-container Docker Compose, monitoring and zero-downtime deployment.",
        "An AI service (FastAPI + Gemini) that explains the results in plain words. In progress.",
      ],
      fr: [
        "Un scan de code-barres qui affiche les informations nutritionnelles et un score santé.",
        "Un algorithme de score écrit en TypeScript.",
        "Un site bilingue (français et anglais) avec une stratégie SEO et de contenu.",
        "CI/CD, Docker Compose multi-conteneurs, monitoring et déploiement sans interruption.",
        "Un service IA (FastAPI + Gemini) qui explique les résultats simplement. En cours.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Docker Compose", "CI/CD", "Monitoring", "FastAPI", "Gemini"],
    role: { en: "Solo creator: product, development and DevOps", fr: "Créateur solo : produit, développement et DevOps" },
    links: [{ label: { en: "Visit nutrikafood.com", fr: "Visiter nutrikafood.com" }, href: "https://nutrikafood.com/en" }],
    images: [
      {
        src: "/images/projects/nutrika-home-dark.webp",
        width: 1920,
        height: 911,
        kind: "desktop",
        alt: {
          en: "Nutrika home page: scan barcodes, understand nutrition, avoid allergens",
          fr: "Page d’accueil de Nutrika : scanner les codes-barres, comprendre la nutrition, éviter les allergènes",
        },
      },
      {
        src: "/images/projects/nutrika-mobile-scores-fr.webp",
        width: 739,
        height: 1410,
        kind: "phone",
        alt: {
          en: "Nutrika on mobile showing Nutri-Score, NOVA group and Eco-Score breakdown",
          fr: "Nutrika sur mobile avec le Nutri-Score, le groupe NOVA et le détail de l’Eco-Score",
        },
      },
    ],
  },
  {
    slug: "athletx",
    name: "Athletx",
    status: "live",
    statusLabel: { en: "Live on the App Store", fr: "Disponible sur l’App Store" },
    type: { en: "iOS app · Workout planner", fr: "App iOS · Planificateur d’entraînement" },
    accent: "#D8F55A",
    platforms: { en: "iOS", fr: "iOS" },
    summary: {
      en: "A workout planner for iPhone with ready-made and custom plans, an exercise library and a weight log.",
      fr: "Un planificateur d’entraînement pour iPhone avec des programmes prêts ou personnalisés, une bibliothèque d’exercices et un suivi du poids.",
    },
    problem: {
      en: "People who train on their own need a clear plan for each day and an easy way to see their progress.",
      fr: "Les personnes qui s’entraînent seules ont besoin d’un plan clair pour chaque jour et d’un moyen simple de suivre leurs progrès.",
    },
    built: {
      en: [
        "A large exercise database with custom and prepared workout plans.",
        "Plan editing and a weight log with progress charts.",
        "Ads with AdMob and a premium subscription with RevenueCat.",
        "Design, logo, development and App Store publishing.",
      ],
      fr: [
        "Une grande base d’exercices avec des programmes personnalisés et prêts à l’emploi.",
        "Modification des programmes et suivi du poids avec graphiques de progression.",
        "Publicités avec AdMob et abonnement premium avec RevenueCat.",
        "Design, logo, développement et publication sur l’App Store.",
      ],
    },
    stack: ["React Native", "Expo", "EAS", "AdMob", "RevenueCat"],
    role: { en: "Solo: design, development and store publishing", fr: "Solo : design, développement et publication" },
    links: [
      { label: { en: "View on the App Store", fr: "Voir sur l’App Store" }, href: "https://apps.apple.com/app/id6818331268" },
      { label: { en: "Athletx website", fr: "Site d’Athletx" }, href: "https://oussamachkir.github.io/athletx-website/" },
    ],
    images: [
      {
        src: "/images/projects/athletx-progress.webp",
        width: 852,
        height: 1846,
        kind: "phone",
        alt: {
          en: "Athletx progress screen with workouts, streak and body weight chart",
          fr: "Écran de progression d’Athletx avec séances, série et courbe de poids",
        },
      },
      {
        src: "/images/projects/athletx-plan.webp",
        width: 924,
        height: 2000,
        kind: "phone",
        alt: {
          en: "Athletx daily workout plan with exercises, sets and rest times",
          fr: "Séance du jour dans Athletx avec exercices, séries et temps de repos",
        },
      },
    ],
  },
  {
    slug: "woolympus",
    name: "Woolympus",
    status: "development",
    statusLabel: { en: "In development", fr: "En développement" },
    type: { en: "2D game · Endless runner", fr: "Jeu 2D · Endless runner" },
    accent: "#E9B949",
    platforms: { en: "iOS and Windows", fr: "iOS et Windows" },
    summary: {
      en: "A cartoon endless runner set at the Ancient Greek Olympics.",
      fr: "Un endless runner cartoon aux Jeux olympiques de la Grèce antique.",
    },
    problem: {
      en: "A light, funny runner game with its own world: the Olympic Games of Ancient Greece, full of myths and gods.",
      fr: "Un jeu de course léger et drôle avec son propre univers : les Jeux olympiques de la Grèce antique, pleins de mythes et de dieux.",
    },
    built: {
      en: [
        "Nikos runs through Athens, the Aegean and Mount Olympus.",
        "He jumps hurdles, rides sheep, glides with his cape and collects coins.",
        "Power-ups, stages and messages from the gods.",
        "A 2D cartoon art style.",
      ],
      fr: [
        "Nikos court à travers Athènes, la mer Égée et le mont Olympe.",
        "Il saute des haies, chevauche des moutons, plane avec sa cape et ramasse des pièces.",
        "Bonus, étapes et messages des dieux.",
        "Un style cartoon en 2D.",
      ],
    },
    stack: ["Unity", "C#"],
    role: { en: "Solo: game design and development", fr: "Solo : game design et développement" },
    links: [{ label: { en: "Code on GitHub", fr: "Code sur GitHub" }, href: "https://github.com/OussamaChkir/woolympus" }],
    images: [
      {
        src: "/images/projects/woolympus-gameplay.webp",
        width: 1376,
        height: 768,
        kind: "desktop",
        alt: {
          en: "Woolympus gameplay: Nikos rides a sheep inside a shield past a cheering crowd in Athens",
          fr: "Woolympus en jeu : Nikos chevauche un mouton protégé par un bouclier devant la foule d’Athènes",
        },
      },
      {
        src: "/images/projects/woolympus-icon.webp",
        width: 1024,
        height: 1024,
        kind: "square",
        alt: {
          en: "Woolympus app icon: an angry Greek runner in a golden helmet",
          fr: "Icône de Woolympus : un coureur grec en colère avec un casque doré",
        },
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
