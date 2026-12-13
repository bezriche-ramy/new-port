import { forwardRef } from "react";
import PropTypes from "prop-types";
import { BsArrowUpRight, BsCheck2 } from "react-icons/bs";
import { imageShape, linkIcons, ProjectGallery } from "./ProjectModal";

/**
 * Large project section: gallery on one side, everything about the project
 * on the other. `reverse` puts the gallery on the right on large screens.
 */
const FeaturedProject = forwardRef(({ project, reverse = false }, ref) => {
  const titleId = `featured-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <article
      ref={ref}
      aria-labelledby={titleId}
      className="overflow-hidden rounded-[28px] border border-border-subtle bg-bg-elevated"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr]">
        <div
          className={`border-b border-border-subtle bg-bg-surface/60 lg:border-b-0 ${
            reverse ? "lg:order-2 lg:border-l" : "lg:border-r"
          }`}
        >
          <div className="lg:sticky lg:top-28">
            <ProjectGallery
              name={project.name}
              images={project.images}
              globalKeys={false}
            />
          </div>
        </div>

        <div className="flex flex-col p-6 md:p-10">
          <p className="font-code text-[11px] uppercase tracking-[0.18em] text-accent">
            {project.tag}
            {project.year && ` · ${project.year}`}
          </p>
          <h3
            id={titleId}
            className="mt-3 font-display text-4xl leading-none tracking-tight text-text-primary md:text-5xl"
          >
            {project.name}
          </h3>
          {project.role && (
            <p className="mt-4 text-sm font-medium text-text-primary">{project.role}</p>
          )}
          <p className="mt-3 text-base leading-relaxed text-text-secondary">
            {project.summary}
          </p>

          <ul className="mt-6 space-y-3 border-t border-border-subtle pt-6">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                <BsCheck2 className="mt-0.5 shrink-0 text-base text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-border-subtle bg-bg-primary px-3 py-1.5 text-xs text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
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
                        ? "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90"
                        : "inline-flex items-center gap-2 rounded-full border border-border-medium px-5 py-3 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-text-primary"
                    }
                  >
                    <Icon aria-hidden="true" />
                    {link.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </article>
  );
});

FeaturedProject.displayName = "FeaturedProject";

FeaturedProject.propTypes = {
  project: PropTypes.shape({
    name: PropTypes.string.isRequired,
    year: PropTypes.string,
    tag: PropTypes.string.isRequired,
    role: PropTypes.string,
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
  reverse: PropTypes.bool,
};

export default FeaturedProject;
