import { motion } from "motion/react";
import { ArrowUpRight, GitFork, ExternalLink, Star } from "lucide-react";
import { PlayCircle } from "lucide-react";

export default function ProjectCard({ project, onViewDetails }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="
        bento-card group flex h-full
        flex-col overflow-hidden
      "
    >
      {/* Project image */}
      <div
        className="
    relative w-full shrink-0
    aspect-video overflow-hidden
    bg-soft
  "
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 block h-full w-full object-contain"
        />

        {/* Featured label */}
        {project.featured && (
          <div
            className="
            absolute left-4 top-4
            flex items-center gap-1.5
            rounded-full border border-border
            bg-surface/90 px-3 py-1.5
            text-xs font-medium text-primary
            backdrop-blur-md
          "
          >
            <Star size={13} />
            Featured
          </div>
        )}

        {/* Category */}
        <div
          className="
          absolute bottom-4 right-4
          rounded-lg bg-surface/90
          px-3 py-1.5 text-xs
          font-medium text-heading
          backdrop-blur-md
        "
        >
          {project.category}
        </div>
      </div>

      {/* Project content */}
      <div className="flex flex-1 flex-col p-6">
        <p
          className="
          mb-2 font-mono text-xs text-primary
        "
        >
          {project.subtitle}
        </p>

        <h3
          className="
          font-display text-2xl font-bold
          transition-colors
          group-hover:text-primary
        "
        >
          {project.title}
        </h3>

        <p
          className="
          mt-3 text-sm leading-relaxed text-muted
        "
        >
          {project.description}
        </p>

        {/* Technology tags */}
        <div
          className="
          mb-6 mt-5 flex flex-wrap gap-2
        "
        >
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="
                rounded-lg border border-border
                bg-background px-2.5 py-1.5
                text-xs text-muted
              "
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Card footer */}
        <div
          className="
          mt-auto flex items-center
          justify-between gap-3
          border-t border-border pt-4
        "
        >
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="
              group/button flex cursor-pointer
              items-center gap-2
              text-sm font-semibold text-primary
            "
          >
            View details
            <ArrowUpRight
              size={17}
              className="
                transition-transform
                group-hover/button:translate-x-0.5
                group-hover/button:-translate-y-0.5
              "
            />
          </button>

          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub repository"
                className="
                  rounded-lg border border-border
                  p-2.5 text-muted transition-colors
                  hover:border-primary hover:text-primary
                "
              >
                <GitFork size={18} />
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                title="Live demo"
                className="
                  rounded-lg border border-border
                  p-2.5 text-muted transition-colors
                  hover:border-primary hover:text-primary
                "
              >
                <ExternalLink size={18} />
              </a>
            )}

            {project.demoVideo && (
              <a
                href={project.demoVideo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${project.title} demo`}
                title="Watch demo"
                className="
      flex h-10 w-10 items-center
      justify-center rounded-xl
      border border-border
      text-muted transition-all
      hover:border-primary
      hover:bg-soft hover:text-primary
    "
              >
                <PlayCircle size={19} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
