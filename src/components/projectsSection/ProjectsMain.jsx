import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import {
  BsArrowUpRight,
  BsChevronLeft,
  BsChevronRight,
  BsClockHistory,
  BsGithub,
  BsGlobe2,
  BsLinkedin,
} from "react-icons/bs";
import { Tilt } from "react-tilt";
import { gsap } from "../../lib/gsap";
import { projects } from "./projectsData";

const tiltOptions = {
  max: 10,
  perspective: 1400,
  scale: 1.02,
  speed: 450,
  transition: true,
  reset: true,
};

const linkIcons = {
  site: BsGlobe2,
  demo: BsArrowUpRight,
  code: BsGithub,
  linkedin: BsLinkedin,
};

const ProjectGallery = ({ name, images, index }) => {
  const [active, setActive] = useState(0);
  const count = images.length;

  if (!count) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgb(var(--accent-rgb) / 0.22), transparent 55%), radial-gradient(circle at 80% 90%, rgb(var(--accent-secondary-rgb) / 0.18), transparent 50%)",
        }}
      >
        <span className="font-code text-[10px] uppercase tracking-[0.28em] text-text-tertiary">
          Projet {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-display text-4xl text-text-primary md:text-5xl">{name}</span>
      </div>
    );
  }

  const go = (step) => setActive((current) => (current + step + count) % count);
  const image = images[active];

  return (
    <>
      <img
        key={image.src}
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain object-center transition-all duration-500 group-hover:scale-[1.02]"
      />

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-border-medium bg-bg-primary/80 text-text-primary backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
            aria-label={`Image précédente de ${name}`}
          >
            <BsChevronLeft className="text-xs" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-border-medium bg-bg-primary/80 text-text-primary backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
            aria-label={`Image suivante de ${name}`}
          >
            <BsChevronRight className="text-xs" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 bg-bg-primary/70 px-2.5 py-1.5 backdrop-blur-sm">
            {images.map((item, dotIndex) => (
              <button
                type="button"
                key={item.src}
                onClick={() => setActive(dotIndex)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  dotIndex === active ? "w-5 bg-accent" : "w-1.5 bg-text-tertiary hover:bg-text-secondary"
                }`}
                aria-label={`Afficher l'image ${dotIndex + 1} sur ${count}`}
                aria-current={dotIndex === active}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
};

ProjectGallery.propTypes = {
  name: PropTypes.string.isRequired,
  images: PropTypes.arrayOf(
    PropTypes.shape({ src: PropTypes.string.isRequired, alt: PropTypes.string.isRequired })
  ).isRequired,
  index: PropTypes.number.isRequired,
};

const ProjectsMain = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const trailerRef = useRef(null);
  const refreshRafRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) {
      return undefined;
    }

    const debugMarkers = import.meta.env.DEV && window.__DEBUG_SCROLL === true;
    const queueLayoutRefresh = () => {
      if (refreshRafRef.current) {
        cancelAnimationFrame(refreshRafRef.current);
      }

      refreshRafRef.current = requestAnimationFrame(() => {
        window.dispatchEvent(new Event("app:layout-updated"));
      });
    };

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);

      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            y: 80,
            opacity: 0,
            rotateX: -10,
            transformOrigin: "50% 100%",
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.12,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 68%",
              once: true,
            },
          }
        );
      }

      if (trailerRef.current) {
        gsap.fromTo(
          trailerRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 68%",
              once: true,
            },
          }
        );
      }

      const getScrollDistance = () => Math.max(track.scrollWidth - window.innerWidth, 0);
      const getScrollEnd = () => Math.max(getScrollDistance(), 1);

      const horizontalTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollEnd()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          markers: debugMarkers,
        },
      });

      horizontalTimeline.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        force3D: true,
      });
    }, section);

    const pendingImages = [];
    let pendingImageCount = 0;
    const onImageSettled = (event) => {
      const image = event.currentTarget;
      image.removeEventListener("load", onImageSettled);
      image.removeEventListener("error", onImageSettled);
      pendingImageCount = Math.max(pendingImageCount - 1, 0);

      if (pendingImageCount === 0) {
        queueLayoutRefresh();
      }
    };

    const images = track.querySelectorAll("img");
    images.forEach((image) => {
      if (image.complete) {
        return;
      }

      pendingImageCount += 1;
      image.addEventListener("load", onImageSettled);
      image.addEventListener("error", onImageSettled);
      pendingImages.push(image);
    });

    if (pendingImageCount === 0) {
      queueLayoutRefresh();
    }

    return () => {
      pendingImages.forEach((image) => {
        image.removeEventListener("load", onImageSettled);
        image.removeEventListener("error", onImageSettled);
      });

      if (refreshRafRef.current) {
        cancelAnimationFrame(refreshRafRef.current);
      }

      ctx.revert();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col justify-center overflow-hidden bg-bg-primary"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, rgb(var(--accent-rgb) / 0.12), transparent 22%), radial-gradient(circle at 86% 78%, rgb(var(--accent-secondary-rgb) / 0.1), transparent 24%)",
        }}
      />

      <div
        className="relative z-10 max-container w-full px-6 py-3 md:px-10 md:py-5"
        ref={headerRef}
      >
        <div className="mb-4 flex items-center gap-4">
          <span className="text-label">Projets</span>
          <div className="h-[1px] flex-1 bg-border-subtle" />
          <span className="font-code text-xs text-text-tertiary">
            {String(projects.length).padStart(2, "0")} projets
          </span>
        </div>
        <h2 className="text-display font-display text-text-primary">
          Mes projets
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary md:text-base">
          Projets réalisés en stage, en freelance pour des clients en France
          et à l&apos;université.
        </p>
      </div>

      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-6 py-4 pl-6 pr-6 will-change-transform md:gap-8 md:px-10 md:py-8"
        >
          {projects.map((project, index) => (
            <Tilt
              key={project.name}
              className="relative h-[72vh] min-h-[470px] w-[88vw] shrink-0 sm:w-[72vw] md:w-[54vw] lg:w-[42vw]"
              options={tiltOptions}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className="project-card-shell group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-border-subtle bg-bg-elevated transition-colors duration-500 hover:border-accent/30"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at top, rgb(var(--accent-rgb) / 0.1), transparent 45%)",
                  }}
                />

                <div
                  className="relative flex h-[38%] shrink-0 items-center justify-center overflow-hidden bg-bg-surface md:h-[42%]"
                  style={{ transform: "translateZ(28px)" }}
                >
                  <ProjectGallery name={project.name} images={project.images} index={index} />

                  {project.year && (
                    <span
                      className="absolute right-3 top-3 bg-bg-primary/72 px-2.5 py-1 font-code text-[10px] text-text-tertiary backdrop-blur-sm"
                      style={{ transform: "translateZ(36px)" }}
                    >
                      {project.year}
                    </span>
                  )}
                </div>

                <div
                  className="relative z-10 flex min-h-0 flex-1 flex-col p-5 md:p-6"
                  style={{ transform: "translateZ(34px)" }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-code text-[10px] uppercase tracking-[0.18em] text-accent">
                        {project.tag}
                      </p>
                      <h3 className="mt-1.5 text-lg font-display text-text-primary transition-colors duration-300 group-hover:text-accent md:text-xl">
                        {project.name}
                      </h3>
                    </div>
                    <span className="shrink-0 font-code text-[10px] text-text-tertiary">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-secondary">
                    {project.summary}
                  </p>

                  {project.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.links.map((link, linkIndex) => {
                        const Icon = linkIcons[link.kind] ?? BsArrowUpRight;
                        return (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              linkIndex === 0
                                ? "inline-flex items-center gap-1.5 bg-accent px-3.5 py-1.5 text-xs font-semibold text-bg-primary transition-all duration-200 hover:gap-2.5"
                                : "inline-flex items-center gap-1.5 border border-border-medium bg-bg-primary/80 px-3.5 py-1.5 text-xs font-medium text-text-primary transition-all duration-200 hover:gap-2.5 hover:border-text-primary"
                            }
                            data-cursor-label="Voir"
                          >
                            <Icon className="text-[11px]" />
                            {link.label}
                          </a>
                        );
                      })}
                    </div>
                  )}

                  {project.details.length > 0 && (
                    <div className="mt-4 hidden min-h-0 flex-1 space-y-3 overflow-hidden border-t border-border-subtle pt-4 md:block">
                      {project.details.map((item) => (
                        <div
                          key={`${project.name}-${item.label}`}
                          className="grid grid-cols-[84px_1fr] gap-3"
                        >
                          <span className="pt-0.5 font-code text-[10px] uppercase tracking-[0.18em] text-text-tertiary">
                            {item.label}
                          </span>
                          <p className="line-clamp-3 text-[13px] leading-relaxed text-text-secondary">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-border-subtle pt-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={`${project.name}-${tech}`}
                        className="flex items-center gap-1.5 text-[11px] text-text-tertiary transition-colors duration-300 group-hover:text-text-secondary"
                      >
                        <span className="h-1 w-1 rounded-full bg-accent/50 transition-colors duration-300 group-hover:bg-accent" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          ))}

          <div className="flex min-w-[280px] shrink-0 items-center md:min-w-[360px]">
            <div
              ref={trailerRef}
              className="w-full border-t border-border-subtle py-10 md:py-14"
            >
              <div className="flex items-center gap-3 text-accent">
                <BsClockHistory className="animate-[spin_7s_linear_infinite] text-xl md:text-2xl" />
                <span className="font-code text-[11px] uppercase tracking-[0.2em] text-text-tertiary md:text-xs">
                  Et ensuite ?
                </span>
              </div>
              <p className="mt-4 max-w-[36ch] text-sm text-text-secondary md:text-base">
                D&apos;autres projets et expérimentations sont disponibles sur mon
                GitHub.
              </p>
              <a
                href="https://github.com/bezriche-ramy"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 border border-border-medium px-4 py-2 text-xs font-medium text-text-primary transition-all duration-200 hover:gap-3 hover:border-accent hover:text-accent"
              >
                <BsGithub className="text-sm" />
                github.com/bezriche-ramy
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsMain;
