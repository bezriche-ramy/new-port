import { FaJava, FaShieldAlt } from "react-icons/fa";
import {
  SiCplusplus,
  SiDocker,
  SiGit,
  SiLinux,
  SiMinio,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import { TbTestPipe } from "react-icons/tb";

/**
 * @typedef {Object} SkillItem
 * @property {string} id
 * @property {string} skill
 * @property {import("react").ComponentType} icon
 * @property {number} score
 * @property {string} domain
 * @property {string[]=} aliases
 * @property {string[]=} keywords
 */

/** @type {SkillItem[]} */
export const skillsData = [
  {
    id: "react",
    skill: "React",
    icon: SiReact,
    score: 93,
    domain: "Développement web",
    aliases: ["react", "reactjs", "vite"],
    keywords: ["interface", "frontend", "web", "composant", "tableau de bord", "dashboard", "ui", "spa"],
  },
  {
    id: "next",
    skill: "Next.js",
    icon: SiNextdotjs,
    score: 90,
    domain: "Développement web",
    aliases: ["next", "nextjs"],
    keywords: ["site", "seo", "vitrine", "reservation", "fullstack", "full stack", "web"],
  },
  {
    id: "typescript",
    skill: "TypeScript",
    icon: SiTypescript,
    score: 88,
    domain: "Développement web",
    aliases: ["typescript", "ts", "javascript", "js"],
    keywords: ["typage", "frontend", "backend", "web", "application"],
  },
  {
    id: "tailwind",
    skill: "Tailwind CSS",
    icon: SiTailwindcss,
    score: 90,
    domain: "Développement web",
    aliases: ["tailwind", "tailwindcss", "css"],
    keywords: ["responsive", "design", "interface", "mobile", "mode sombre"],
  },
  {
    id: "nestjs",
    skill: "NestJS",
    icon: SiNestjs,
    score: 85,
    domain: "Back-end",
    aliases: ["nestjs", "nest", "node", "nodejs"],
    keywords: ["api", "rest", "serveur", "backend", "microservices", "authentification", "bullmq"],
  },
  {
    id: "prisma",
    skill: "Prisma",
    icon: SiPrisma,
    score: 82,
    domain: "Back-end",
    aliases: ["prisma", "orm"],
    keywords: ["base de donnees", "donnees", "schema", "backend", "migration"],
  },
  {
    id: "postgresql",
    skill: "PostgreSQL",
    icon: SiPostgresql,
    score: 84,
    domain: "Back-end",
    aliases: ["postgresql", "postgres", "sql"],
    keywords: ["base de donnees", "donnees", "sql", "requete", "backend"],
  },
  {
    id: "mongodb",
    skill: "MongoDB",
    icon: SiMongodb,
    score: 76,
    domain: "Back-end",
    aliases: ["mongodb", "mongo", "nosql"],
    keywords: ["base de donnees", "donnees", "nosql", "backend"],
  },
  {
    id: "mysql",
    skill: "MySQL",
    icon: SiMysql,
    score: 76,
    domain: "Back-end",
    aliases: ["mysql"],
    keywords: ["base de donnees", "donnees", "sql", "backend"],
  },
  {
    id: "minio",
    skill: "MinIO",
    icon: SiMinio,
    score: 75,
    domain: "Back-end",
    aliases: ["minio", "s3", "stockage"],
    keywords: ["fichiers", "stockage", "upload", "documents", "photos", "videos"],
  },
  {
    id: "stripe",
    skill: "Stripe",
    icon: SiStripe,
    score: 84,
    domain: "Back-end",
    aliases: ["stripe", "stripe connect"],
    keywords: ["paiement", "paiements", "abonnement", "facturation", "factures", "codes promo"],
  },
  {
    id: "docker",
    skill: "Docker",
    icon: SiDocker,
    score: 82,
    domain: "DevOps",
    aliases: ["docker", "docker compose", "conteneur"],
    keywords: ["deploiement", "deployer", "conteneur", "vps", "serveur", "production", "mise en ligne"],
  },
  {
    id: "linux",
    skill: "Linux",
    icon: SiLinux,
    score: 80,
    domain: "DevOps",
    aliases: ["linux", "nginx", "caddy"],
    keywords: ["serveur", "vps", "deploiement", "administration", "hebergement"],
  },
  {
    id: "git",
    skill: "Git & CI/CD",
    icon: SiGit,
    score: 86,
    domain: "DevOps",
    aliases: ["git", "github", "ci cd", "cicd", "webhooks"],
    keywords: ["integration continue", "deploiement continu", "automatisation", "equipe", "versionnement"],
  },
  {
    id: "vitest",
    skill: "Vitest",
    icon: SiVitest,
    score: 82,
    domain: "Qualité & sécurité",
    aliases: ["vitest", "tests unitaires"],
    keywords: ["tests", "test", "qualite", "fiabilite", "bugs"],
  },
  {
    id: "playwright",
    skill: "Playwright",
    icon: TbTestPipe,
    score: 78,
    domain: "Qualité & sécurité",
    aliases: ["playwright", "e2e", "bout en bout"],
    keywords: ["tests", "test", "qualite", "parcours", "navigateur"],
  },
  {
    id: "cybersecurity",
    skill: "Cybersécurité",
    icon: FaShieldAlt,
    score: 80,
    domain: "Qualité & sécurité",
    aliases: ["securite", "cybersecurite", "ida pro", "ghidra", "malware"],
    keywords: ["securite", "intrusion", "pentest", "hardening", "reverse", "rgpd"],
  },
  {
    id: "java",
    skill: "Java",
    icon: FaJava,
    score: 77,
    domain: "Back-end",
    aliases: ["java", "jvm"],
    keywords: ["programmation", "objet", "poo", "backend"],
  },
  {
    id: "python",
    skill: "Python",
    icon: SiPython,
    score: 80,
    domain: "Back-end",
    aliases: ["python"],
    keywords: ["script", "automatisation", "donnees", "analyse"],
  },
  {
    id: "cpp",
    skill: "C/C++",
    icon: SiCplusplus,
    score: 74,
    domain: "Back-end",
    aliases: ["c++", "cpp", "langage c"],
    keywords: ["compilateur", "flex", "bison", "systeme", "bas niveau"],
  },
];

export const domains = [
  {
    title: "Développement web",
    items: ["Next.js, React", "TypeScript, Vite", "Node.js", "Tailwind CSS"],
  },
  {
    title: "Back-end",
    items: ["NestJS, API REST", "Prisma, BullMQ", "PostgreSQL, MongoDB, MySQL", "Stripe, Centrifugo, MinIO"],
  },
  {
    title: "DevOps",
    items: ["Docker, Docker Compose", "CI/CD (GitHub Webhooks)", "Linux", "Git"],
  },
  {
    title: "Qualité & sécurité",
    items: ["Vitest, Playwright", "ESLint", "IDA Pro, Ghidra", "Analyse de malwares"],
  },
];

export const skillDomainMap = skillsData.reduce((acc, skill) => {
  acc[skill.id] = skill.domain || "Autre";
  return acc;
}, {});
