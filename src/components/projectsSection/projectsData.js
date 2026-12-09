/**
 * Projets affichés dans la section « Projets ».
 * Contenu repris du CV (Campus France) : uniquement les projets qui y figurent.
 *
 * @typedef {Object} ProjectLink
 * @property {string} label
 * @property {string} href
 * @property {"site" | "demo" | "code" | "linkedin"} kind
 *
 * @typedef {Object} Project
 * @property {string} name
 * @property {string=} year
 * @property {string} tag
 * @property {string} summary
 * @property {{ src: string, alt: string }[]} images
 * @property {{ label: string, text: string }[]} details
 * @property {string[]} technologies
 * @property {ProjectLink[]} links
 */

/** @type {Project[]} */
export const projects = [
  {
    name: "WeLink",
    year: "2026",
    tag: "Stage · Shams Djazair",
    summary:
      "Plateforme de suivi de fichiers et de gestion de projets : projets, tâches, réunions et fichiers des équipes.",
    images: [
      { src: "/projects/welink/master-liste.png", alt: "WeLink : master liste des documents d'un projet" },
      { src: "/projects/welink/envois.png", alt: "WeLink : suivi des envois de documents" },
      { src: "/projects/welink/reunions.png", alt: "WeLink : planning des réunions du projet" },
    ],
    details: [
      {
        label: "Rôle",
        text: "Conception, développement et déploiement : frontend React et Vite, API NestJS, PostgreSQL et stockage MinIO.",
      },
      {
        label: "Points clés",
        text: "Files BullMQ, messagerie temps réel (Centrifugo), microservices pour les e-mails, déploiement Docker Compose sur VPS avec CI/CD.",
      },
    ],
    technologies: ["React", "NestJS", "PostgreSQL", "MinIO", "BullMQ", "Centrifugo", "Docker"],
    links: [
      { label: "Post du CEO", href: "https://lnkd.in/p/dga-2fgC", kind: "linkedin" },
    ],
  },
  {
    name: "ELEV8",
    year: "2026",
    tag: "Freelance · Client en France",
    summary:
      "Plateforme web de coaching sportif en trois langues, avec trois espaces : coach, athlète et super administrateur.",
    images: [
      { src: "/projects/elev8/dashboard-coach.jpg", alt: "ELEV8 : tableau de bord du coach" },
      { src: "/projects/elev8/espace-athlete.jpg", alt: "ELEV8 : accueil de l'espace athlète" },
      { src: "/projects/elev8/seance-direct.jpg", alt: "ELEV8 : séance d'entraînement en direct" },
      { src: "/projects/elev8/messagerie.jpg", alt: "ELEV8 : messagerie entre coach et athlète" },
      { src: "/projects/elev8/progression.jpg", alt: "ELEV8 : suivi de la progression" },
    ],
    details: [
      {
        label: "Rôle",
        text: "La plateforme web uniquement (l'application mobile est développée à part) : API REST existante et temps réel via Centrifugo.",
      },
      {
        label: "Points clés",
        text: "Paiements Stripe et Stripe Connect, messagerie, séances en direct, suivi nutritionnel. Plus de 650 tests Vitest et des tests Playwright.",
      },
    ],
    technologies: ["TypeScript", "Stripe Connect", "Centrifugo", "Vitest", "Playwright", "Docker"],
    links: [{ label: "Voir le site", href: "https://myelev8.app", kind: "site" }],
  },
  {
    name: "UMEL Couture",
    year: "2026",
    tag: "Freelance · Client en France",
    summary:
      "Plateforme de réservation et logiciel de gestion d'atelier pour une boutique de robes de mariée.",
    images: [{ src: "/projects/umel/accueil.jpg", alt: "UMEL Couture : page d'accueil du site" }],
    details: [
      {
        label: "Site",
        text: "Rendez-vous en ligne avec empreinte bancaire Stripe et bandeau de cookies conforme RGPD/CNIL.",
      },
      {
        label: "Atelier",
        text: "Tableau de bord sur tablette : dossier client, parcours de la mariée en 8 étapes, devis, contrats et factures signés.",
      },
    ],
    technologies: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "Nginx"],
    links: [{ label: "Voir le site", href: "https://umelcouture.com", kind: "site" }],
  },
  {
    name: "VAMOS",
    year: "2024",
    tag: "Projet full stack",
    summary:
      "Application web pour agences de voyage, avec gestion et réservation de forfaits.",
    images: [
      {
        src: "https://i.ibb.co/QjxH2Lz4/Screenshot-from-2025-02-24-17-39-54.png",
        alt: "VAMOS : aperçu de l'application",
      },
    ],
    details: [
      {
        label: "Fonctions",
        text: "Gestion et réservation de forfaits, suivi d'itinéraires et cartes interactives.",
      },
    ],
    technologies: ["Full stack", "Réservation", "Cartes interactives"],
    links: [{ label: "Démo", href: "https://islam04.pythonanywhere.com/", kind: "demo" }],
  },
  {
    name: "KPI Analyzer",
    year: "2024",
    tag: "Stage · Djezzy",
    summary:
      "Outil d'analyse des indicateurs télécom, avec gestion des alertes et visualisation des données.",
    images: [{ src: "https://i.ibb.co/WSMx6DR/image.png", alt: "KPI Analyzer : aperçu" }],
    details: [
      {
        label: "Contexte",
        text: "Analyse des KPI des connexions LTE, RRC et S1 et mise en place d'un reporting automatisé.",
      },
    ],
    technologies: ["Analyse de données", "Alertes", "Reporting"],
    links: [],
  },
  {
    name: "CryptDecrypt",
    year: "2024",
    tag: "Projet universitaire",
    summary: "Application de démonstration de plusieurs algorithmes de chiffrement.",
    images: [
      {
        src: "https://i.ibb.co/VWTzzcKd/Screenshot-from-2025-05-01-16-53-08.png",
        alt: "CryptDecrypt : aperçu de l'application",
      },
    ],
    details: [],
    technologies: ["Java", "Python", "Cryptographie"],
    links: [
      { label: "Démo", href: "https://crypto-project-sable-nu.vercel.app/", kind: "demo" },
      { label: "Code", href: "https://github.com/bezriche-ramy/crypto-project", kind: "code" },
    ],
  },
  {
    name: "Cloud Security Lab",
    year: "2024",
    tag: "Cybersécurité",
    summary:
      "Environnement virtualisé de test d'intrusion, avec renforcement de la sécurité (hardening).",
    images: [{ src: "https://i.ibb.co/GQdDKqGS/image.png", alt: "Cloud Security Lab : aperçu" }],
    details: [],
    technologies: ["Virtualisation", "Pentest", "Hardening"],
    links: [],
  },
  {
    name: "Compiler",
    tag: "Projet universitaire",
    summary: "Compilateur avec analyse lexicale et syntaxique, et gestion des rapports d'erreurs.",
    images: [],
    details: [],
    technologies: ["C", "Flex", "Bison"],
    links: [],
  },
];
