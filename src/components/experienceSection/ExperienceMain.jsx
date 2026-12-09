import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { projects } from "../projectsSection/projectsData";

const experiences = [
  {
    job: "Stagiaire, département IT",
    company: "Shams Djazair, Alger",
    date: "Février 2026 – juin 2026 (5 mois)",
    responsibilities: [
      "Conception, développement et déploiement de WeLink, plateforme de suivi de fichiers et de gestion de projets (projets, tâches, réunions et fichiers des équipes).",
      "Développement du frontend avec React et Vite, et de l'API avec NestJS, avec PostgreSQL pour les données et MinIO pour le stockage des fichiers.",
      "Mise en place de files d'attente BullMQ pour les traitements asynchrones, et de la messagerie en temps réel avec Centrifugo.",
      "Développement de microservices orientés événements pour les notifications par e-mail et les invitations de calendrier.",
      "Conteneurisation avec Docker Compose et déploiement sur un serveur VPS, avec une chaîne d'intégration et de déploiement continus via GitHub Webhooks.",
    ],
  },
  {
    job: "Développeur web full stack (freelance)",
    company: "À distance, clients basés en France",
    date: "Septembre 2025 – présent",
    responsibilities: [
      "UMEL Couture : plateforme de réservation et logiciel de gestion d'atelier pour une boutique de robes de mariée (Next.js, Prisma, PostgreSQL, Stripe).",
      "ELEV8 : plateforme web de coaching sportif en trois langues, avec paiements Stripe Connect et temps réel via Centrifugo.",
      "Plus de 650 tests unitaires (Vitest) et tests de bout en bout (Playwright) sur ELEV8, déploiement Docker sur VPS.",
    ],
  },
  {
    job: "Stagiaire, Technology & Innovation, département Optimization",
    company: "Djezzy, Alger",
    date: "Juillet 2024 – septembre 2024",
    responsibilities: [
      "Analyse des indicateurs de performance (KPI) des connexions LTE, RRC et S1.",
      "Participation à l'optimisation des performances du réseau et à la mise en place d'un reporting automatisé.",
      "Surveillance de l'utilisation des PRB (Physical Resource Blocks) et amélioration des systèmes de reporting existants.",
    ],
  },
];

const expertiseAreas = [
  { name: "Développement web (React, Next.js)", level: 92 },
  { name: "Back-end et API (NestJS, PostgreSQL)", level: 85 },
  { name: "DevOps (Docker, CI/CD)", level: 78 },
  { name: "Tests et qualité (Vitest, Playwright)", level: 80 },
];

const stats = [
  { value: "2", label: "Stages" },
  { value: "2", label: "Clients en France" },
  { value: String(projects.length), label: "Projets" },
];

const ExperienceMain = () => {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const timelineRef = useRef(null);
  const lineRef = useRef(null);
  const cardRefs = useRef([]);
  const dotRefs = useRef([]);
  const barRefs = useRef([]);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);

      if (lineRef.current && timelineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 70%",
              end: "bottom 30%",
              scrub: true,
            },
          }
        );
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            y: 52,
            opacity: 0,
            x: (index) => (index % 2 === 0 ? 30 : -30),
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            stagger: 0.16,
            duration: 0.84,
            ease: "power3.out",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      dotRefs.current.filter(Boolean).forEach((dot, index) => {
        gsap.fromTo(
          dot,
          {
            scale: 0.72,
            boxShadow: "0 0 0 0 rgb(var(--accent-rgb) / 0.45)",
          },
          {
            scale: 1,
            boxShadow: "0 0 0 10px rgb(var(--accent-rgb) / 0)",
            duration: 0.72,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardRefs.current[index],
              start: "top 76%",
              once: true,
            },
          }
        );
      });

      barRefs.current.filter(Boolean).forEach((bar) => {
        const width = bar.dataset.level;
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${width}%`,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (leftColRef.current) {
          gsap.to(leftColRef.current, {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }

        if (timelineRef.current) {
          gsap.to(timelineRef.current, {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.15,
            },
          });
        }

        if (glowRef.current) {
          gsap.to(glowRef.current, {
            yPercent: -16,
            xPercent: 10,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative bg-bg-primary overflow-hidden">
      <div
        ref={glowRef}
        className="pointer-events-none absolute right-[10%] top-[14%] hidden h-72 w-72 rounded-full opacity-55 blur-[120px] lg:block"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--accent-rgb) / 0.14) 0%, transparent 72%)",
        }}
      />

      <div className="section-padding max-container relative z-10">
        <div className="mb-12 flex items-center gap-4">
          <span className="text-label">Expérience</span>
          <div className="h-[1px] flex-1 bg-border-subtle" />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div ref={leftColRef}>
            <h2 className="text-display font-display text-text-primary">
              Parcours
              <br />
              professionnel
            </h2>

            <div className="mt-8 flex flex-wrap gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <span className="font-display text-3xl text-accent">{stat.value}</span>
                  <p className="mt-1 text-xs uppercase tracking-wider text-text-tertiary">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-4">
              {expertiseAreas.map((area, index) => (
                <div key={area.name}>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-text-secondary">{area.name}</span>
                    <span className="font-code text-text-tertiary">
                      {area.level}%
                    </span>
                  </div>
                  <div className="overflow-hidden bg-border-subtle h-[2px]">
                    <div
                      ref={(el) => {
                        barRefs.current[index] = el;
                      }}
                      data-level={area.level}
                      className="h-full bg-accent will-change-transform"
                      style={{ width: 0 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div ref={timelineRef} className="relative">
            <div
              ref={lineRef}
              className="absolute bottom-0 left-4 top-0 hidden w-[1px] bg-accent md:block"
            />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <article
                  key={exp.job}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className="relative md:pl-12"
                >
                  <span
                    ref={(el) => {
                      dotRefs.current[index] = el;
                    }}
                    className="absolute left-[11px] top-2 hidden h-[9px] w-[9px] rounded-full border-2 border-accent bg-bg-primary md:block"
                  />

                  <p className="mb-2 font-code text-xs uppercase tracking-widest text-text-tertiary">
                    {exp.date}
                  </p>
                  <h3 className="font-display text-xl text-text-primary md:text-2xl">
                    {exp.job}
                  </h3>
                  <p className="mt-1 text-sm text-accent">{exp.company}</p>

                  <ul className="mt-5 space-y-3">
                    {exp.responsibilities.map((resp, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                      >
                        <span className="mt-1 shrink-0 text-text-tertiary">-</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {index < experiences.length - 1 && (
                    <div className="mt-12 h-[1px] bg-border-subtle" />
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceMain;
