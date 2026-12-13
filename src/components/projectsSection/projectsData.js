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
 * @property {boolean=} featured  Shown as a large section instead of a card
 * @property {string=} role
 * @property {string} summary
 * @property {{ src: string, alt: string }[]} images
 * @property {string[]} highlights
 * @property {string[]} technologies
 * @property {ProjectLink[]} links
 */

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

/** @type {Project[]} */
export const projects = [
  {
    name: "ELEV8",
    year: "2026",
    tag: "Freelance · Client en France",
    featured: true,
    role: "Développeur web full stack en freelance, pour un client en France",
    summary:
      "Plateforme web de coaching sportif en trois langues, avec trois espaces : coach, athlète et super administrateur.",
    images: [
      { src: asset("projects/elev8/dashboard-coach.jpg"), alt: "ELEV8 : tableau de bord du coach" },
      { src: asset("projects/elev8/espace-athlete.jpg"), alt: "ELEV8 : accueil de l'espace athlète" },
      { src: asset("projects/elev8/seance-direct.jpg"), alt: "ELEV8 : séance d'entraînement en direct" },
      { src: asset("projects/elev8/messagerie.jpg"), alt: "ELEV8 : messagerie entre coach et athlète" },
      { src: asset("projects/elev8/progression.jpg"), alt: "ELEV8 : suivi de la progression" },
    ],
    highlights: [
      "Mon rôle : la plateforme web uniquement (ELEV8 a aussi une application mobile, développée séparément).",
      "Application web en trois langues et trois espaces (coach, athlète, super administrateur), avec intégration d'une API REST existante et temps réel via Centrifugo.",
      "Paiements Stripe : abonnements des coachs, comptes Stripe Connect pour être payé par les athlètes, contrats versionnés avec PDF et codes promo.",
      "Fonctionnalités : messagerie avec photos et vidéos, prise de rendez-vous, séances d'entraînement en direct avec chronomètre, suivi nutritionnel et bilans de progression.",
      "Interface web responsive, confortable sur ordinateur, tablette et téléphone, avec mode sombre.",
      "Qualité : plus de 650 tests unitaires (Vitest) et tests de bout en bout (Playwright). Déploiement Docker derrière Caddy, sur un VPS.",
    ],
    technologies: ["TypeScript", "Stripe", "Stripe Connect", "Centrifugo", "Vitest", "Playwright", "Docker", "Caddy"],
    links: [{ label: "Voir le site", href: "https://myelev8.app", kind: "site" }],
  },
  {
    name: "WeLink",
    year: "2026",
    tag: "Stage · Shams Djazair",
    featured: true,
    role: "Stagiaire, département IT chez Shams Djazair (Alger), février – juin 2026",
    summary:
      "Plateforme de suivi de fichiers et de gestion de projets : projets, tâches, réunions et fichiers des équipes.",
    images: [
      { src: asset("projects/welink/master-liste.png"), alt: "WeLink : master liste des documents d'un projet" },
      { src: asset("projects/welink/envois.png"), alt: "WeLink : suivi des envois de documents" },
      { src: asset("projects/welink/reunions.png"), alt: "WeLink : planning des réunions du projet" },
    ],
    highlights: [
      "Conception, développement et déploiement de WeLink, plateforme de suivi de fichiers et de gestion de projets (projets, tâches, réunions et fichiers des équipes).",
      "Développement du frontend avec React et Vite, et de l'API avec NestJS, avec PostgreSQL pour les données et MinIO pour le stockage des fichiers.",
      "Mise en place de files d'attente BullMQ pour les traitements asynchrones, et de la messagerie en temps réel avec Centrifugo.",
      "Développement de microservices orientés événements pour les notifications par e-mail et les invitations de calendrier.",
      "Conteneurisation avec Docker Compose et déploiement sur un serveur VPS, avec une chaîne d'intégration et de déploiement continus via GitHub Webhooks.",
    ],
    technologies: ["React", "Vite", "NestJS", "PostgreSQL", "MinIO", "BullMQ", "Centrifugo", "Docker Compose"],
    links: [
      { label: "Post du CEO", href: "https://lnkd.in/p/dga-2fgC", kind: "linkedin" },
    ],
  },
  {
    name: "UMEL Couture",
    year: "2026",
    tag: "Freelance · Client en France",
    summary:
      "Plateforme de réservation et logiciel de gestion d'atelier pour une boutique de robes de mariée.",
    images: [{ src: asset("projects/umel/accueil.jpg"), alt: "UMEL Couture : page d'accueil du site" }],
    highlights: [
      "Plateforme pour une boutique de robes de mariée : rendez-vous en ligne avec empreinte bancaire Stripe, bandeau de cookies conforme RGPD/CNIL.",
      "Tableau de bord d'atelier sur tablette qui remplace les classeurs papier : dossier client numérique, parcours de la mariée en 8 étapes, devis, contrats et factures signés, PDF envoyés par e-mail.",
      "Gestion du stock et du calendrier des robes de location, et campagnes e-mail.",
    ],
    technologies: ["Next.js 16", "React", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "Nginx"],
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
    highlights: [
      "Gestion et réservation de forfaits de voyage.",
      "Suivi d'itinéraires et cartes interactives.",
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
    highlights: [
      "Analyse des indicateurs de performance (KPI) des connexions LTE, RRC et S1.",
      "Gestion des alertes et visualisation des données.",
      "Contribution à la mise en place d'un reporting automatisé.",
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
      { src: asset("projects/cryptdecrypt/accueil.jpg"), alt: "CryptDecrypt : page d'accueil et liste des algorithmes" },
      { src: asset("projects/cryptdecrypt/vigenere.jpg"), alt: "CryptDecrypt : chiffrement de Vigenère" },
      { src: asset("projects/cryptdecrypt/aes-128.jpg"), alt: "CryptDecrypt : chiffrement AES-128" },
      { src: asset("projects/cryptdecrypt/analyse-frequences.jpg"), alt: "CryptDecrypt : analyse de fréquences en français" },
    ],
    highlights: [
      "Démonstration de plusieurs algorithmes de chiffrement, développée en Java et en Python.",
      "12 outils interactifs : DES, César, Vigenère, Affine, Hill, Playfair, masque jetable, RC4, AES-128, El Gamal, indice de coïncidence et analyse de fréquences.",
      "Chiffrement et déchiffrement en direct, avec une explication de chaque algorithme.",
    ],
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
    highlights: [
      "Environnement virtualisé pour les tests d'intrusion.",
      "Renforcement de la sécurité des systèmes (hardening).",
    ],
    technologies: ["Virtualisation", "Pentest", "Hardening"],
    links: [],
  },
  {
    name: "Compiler",
    tag: "Projet universitaire",
    summary: "Compilateur avec analyse lexicale et syntaxique, et gestion des rapports d'erreurs.",
    images: [],
    highlights: [
      "Analyse lexicale avec Flex et analyse syntaxique avec Bison, en C.",
      "Gestion des rapports d'erreurs.",
    ],
    technologies: ["C", "Flex", "Bison"],
    links: [],
  },
];
