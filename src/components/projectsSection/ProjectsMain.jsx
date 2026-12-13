import { useCallback, useEffect, useRef, useState } from "react";
import { BsArrowRight, BsGithub, BsImages } from "react-icons/bs";
import { gsap } from "../../lib/gsap";
import { projects } from "./projectsData";
import ProjectModal, { ProjectCover } from "./ProjectModal";
import FeaturedProject from "./FeaturedProject";

const MAX_CARD_TECH = 4;
const featuredProjects = projects.filter((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);

const ProjectsMain = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const featuredRefs = useRef([]);
  const gridRef = useRef(null);
  const triggerRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
          }
        );
      }

      featuredRefs.current.filter(Boolean).forEach((block) => {
        gsap.fromTo(
          block,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: block, start: "top 85%", once: true },
          }
        );
      });

      const cards = cardRefs.current.filter(Boolean);
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: { trigger: gridRef.current, start: "top 85%", once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openProject = (index, event) => {
    triggerRef.current = event.currentTarget;
    setOpenIndex(index);
  };

  const closeProject = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative bg-bg-primary">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 15% 10%, rgb(var(--accent-rgb) / 0.08), transparent 25%), radial-gradient(circle at 86% 85%, rgb(var(--accent-secondary-rgb) / 0.07), transparent 25%)",
        }}
      />

      <div className="section-padding max-container relative z-10">
        <div ref={headerRef}>
          <div className="mb-4 flex items-center gap-4">
            <span className="text-label">Projets</span>
            <div className="h-[1px] flex-1 bg-border-subtle" />
            <span className="font-code text-xs text-text-tertiary">
              {String(projects.length).padStart(2, "0")} projets
            </span>
          </div>
          <h2 className="text-display font-display text-text-primary">Mes projets</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary md:text-base">
            Projets réalisés en stage, en freelance pour des clients en France et à
            l&apos;université.
          </p>
        </div>

        <div className="mt-12 space-y-8 md:space-y-10">
          {featuredProjects.map((project, index) => (
            <FeaturedProject
              key={project.name}
              project={project}
              reverse={index % 2 === 1}
              ref={(element) => {
                featuredRefs.current[index] = element;
              }}
            />
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <h3 className="font-display text-3xl text-text-primary md:text-4xl">Autres projets</h3>
          <p className="text-sm text-text-secondary">
            Cliquez sur un projet pour voir tous les détails.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {otherProjects.map((project, index) => {
            const cover = project.images[0];
            const extraTech = project.technologies.length - MAX_CARD_TECH;

            return (
              <div
                key={project.name}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
              >
                <button
                  type="button"
                  onClick={(event) => openProject(index, event)}
                  aria-haspopup="dialog"
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[20px] border border-border-subtle bg-bg-elevated text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-28px_rgb(var(--accent-rgb)/0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-bg-surface">
                    {cover ? (
                      <img
                        src={cover.src}
                        alt={cover.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <ProjectCover name={project.name} />
                    )}

                    {project.year && (
                      <span className="absolute right-3 top-3 bg-bg-primary/80 px-2.5 py-1 font-code text-[10px] text-text-secondary backdrop-blur-sm">
                        {project.year}
                      </span>
                    )}
                    {project.images.length > 1 && (
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-bg-primary/80 px-2.5 py-1 font-code text-[10px] text-text-secondary backdrop-blur-sm">
                        <BsImages />
                        {project.images.length} images
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-code text-[10px] uppercase tracking-[0.18em] text-accent">
                      {project.tag}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl text-text-primary transition-colors duration-300 group-hover:text-accent">
                      {project.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-secondary">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, MAX_CARD_TECH).map((tech) => (
                        <span
                          key={tech}
                          className="border border-border-subtle px-2 py-1 text-[11px] text-text-tertiary"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraTech > 0 && (
                        <span className="px-1 py-1 text-[11px] text-text-tertiary">+{extraTech}</span>
                      )}
                    </div>

                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-accent transition-all duration-300 group-hover:gap-3">
                      Voir les détails
                      <BsArrowRight />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-border-subtle pt-8">
          <p className="text-sm text-text-secondary">
            D&apos;autres projets et expérimentations sont sur mon GitHub.
          </p>
          <a
            href="https://github.com/bezriche-ramy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-border-medium px-4 py-2 text-xs font-medium text-text-primary transition-all duration-200 hover:gap-3 hover:border-accent hover:text-accent"
          >
            <BsGithub className="text-sm" />
            github.com/bezriche-ramy
          </a>
        </div>
      </div>

      {openIndex !== null && (
        <ProjectModal project={otherProjects[openIndex]} onClose={closeProject} />
      )}
    </section>
  );
};

export default ProjectsMain;
