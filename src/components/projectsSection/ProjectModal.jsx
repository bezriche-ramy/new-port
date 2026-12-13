import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PropTypes from "prop-types";
import {
  BsArrowUpRight,
  BsCheck2,
  BsChevronLeft,
  BsChevronRight,
  BsGithub,
  BsGlobe2,
  BsLinkedin,
  BsXLg,
} from "react-icons/bs";
import { gsap } from "../../lib/gsap";

export const linkIcons = {
  site: BsGlobe2,
  demo: BsArrowUpRight,
  code: BsGithub,
  linkedin: BsLinkedin,
};

export const ProjectCover = ({ name, label }) => (
  <div
    className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center"
    style={{
      background:
        "radial-gradient(circle at 30% 20%, rgb(var(--accent-rgb) / 0.22), transparent 55%), radial-gradient(circle at 80% 90%, rgb(var(--accent-secondary-rgb) / 0.18), transparent 50%)",
    }}
  >
    {label && (
      <span className="font-code text-[10px] uppercase tracking-[0.28em] text-text-tertiary">
        {label}
      </span>
    )}
    <span className="font-display text-4xl text-text-primary md:text-5xl">{name}</span>
  </div>
);

ProjectCover.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
};

export const imageShape = PropTypes.shape({
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
});

export const ProjectGallery = ({ name, images, globalKeys = true, frameClassName = "" }) => {
  const [active, setActive] = useState(0);
  const count = images.length;

  const handleArrowKey = (event) => {
    if (event.key === "ArrowRight") setActive((current) => (current + 1) % count);
    if (event.key === "ArrowLeft") setActive((current) => (current - 1 + count) % count);
  };

  // In the modal, arrows work anywhere; on the page, only inside this gallery.
  useEffect(() => {
    if (!globalKeys || count < 2) return undefined;

    const onKey = (event) => {
      if (event.key === "ArrowRight") setActive((current) => (current + 1) % count);
      if (event.key === "ArrowLeft") setActive((current) => (current - 1 + count) % count);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, globalKeys]);

  if (!count) {
    return (
      <div className="aspect-video w-full overflow-hidden bg-bg-surface">
        <ProjectCover name={name} />
      </div>
    );
  }

  const go = (step) => setActive((current) => (current + step + count) % count);
  const image = images[active];

  return (
    <div onKeyDown={globalKeys || count < 2 ? undefined : handleArrowKey}>
      <div
        className={`relative flex aspect-video w-full items-center justify-center overflow-hidden bg-bg-surface ${frameClassName}`}
      >
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          decoding="async"
          className="max-h-full max-w-full object-contain"
        />

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-border-medium bg-bg-primary/85 text-text-primary backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
              aria-label="Image précédente"
            >
              <BsChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-border-medium bg-bg-primary/85 text-text-primary backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
              aria-label="Image suivante"
            >
              <BsChevronRight />
            </button>
            <span className="absolute bottom-3 right-3 bg-bg-primary/85 px-2.5 py-1 font-code text-[10px] text-text-secondary backdrop-blur-sm">
              {active + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex gap-2 overflow-x-auto border-t border-border-subtle bg-bg-surface/60 p-3">
          {images.map((item, index) => (
            <button
              type="button"
              key={item.src}
              onClick={() => setActive(index)}
              className={`h-14 w-24 shrink-0 overflow-hidden border transition-all duration-200 md:h-16 md:w-28 ${
                index === active
                  ? "border-accent opacity-100"
                  : "border-border-subtle opacity-60 hover:opacity-100"
              }`}
              aria-label={`Afficher l'image ${index + 1} sur ${count}`}
              aria-current={index === active}
            >
              <img src={item.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

ProjectGallery.propTypes = {
  name: PropTypes.string.isRequired,
  images: PropTypes.arrayOf(imageShape).isRequired,
  globalKeys: PropTypes.bool,
  frameClassName: PropTypes.string,
};

const ProjectModal = ({ project, onClose }) => {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.__lenis?.stop();
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" });
    gsap.fromTo(
      panelRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", delay: 0.05 }
    );

    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previousOverflow;
      window.__lenis?.start();
    };
  }, [onClose]);

  const titleId = `project-title-${project.name.replace(/\s+/g, "-").toLowerCase()}`;

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[300] flex items-center justify-center bg-bg-primary/90 p-3 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-border-medium bg-bg-elevated text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent md:right-6 md:top-6"
        aria-label="Fermer"
      >
        <BsXLg />
      </button>

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-[24px] border border-border-subtle bg-bg-elevated shadow-2xl shadow-black/30"
      >
        <ProjectGallery name={project.name} images={project.images} />

        <div className="grid grid-cols-1 gap-8 p-6 md:p-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div>
            <p className="font-code text-[11px] uppercase tracking-[0.18em] text-accent">
              {project.tag}
              {project.year ? ` · ${project.year}` : ""}
            </p>
            <h3 id={titleId} className="mt-2 font-display text-3xl text-text-primary md:text-4xl">
              {project.name}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">{project.summary}</p>

            {project.highlights.length > 0 && (
              <>
                <h4 className="mt-8 text-label">Ce que j&apos;ai fait</h4>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                      <BsCheck2 className="mt-0.5 shrink-0 text-base text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-label">Technologies</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.links.length > 0 && (
              <div>
                <h4 className="text-label">Liens</h4>
                <div className="mt-4 flex flex-col gap-3">
                  {project.links.map((link, index) => {
                    const Icon = linkIcons[link.kind] ?? BsArrowUpRight;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          index === 0
                            ? "inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-bg-primary transition-all duration-200 hover:gap-3"
                            : "inline-flex items-center justify-center gap-2 border border-border-medium px-5 py-3 text-sm font-medium text-text-primary transition-all duration-200 hover:gap-3 hover:border-text-primary"
                        }
                      >
                        <Icon />
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

ProjectModal.propTypes = {
  project: PropTypes.shape({
    name: PropTypes.string.isRequired,
    year: PropTypes.string,
    tag: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(imageShape).isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    links: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        href: PropTypes.string.isRequired,
        kind: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ProjectModal;
