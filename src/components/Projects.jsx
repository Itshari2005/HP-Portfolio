import { useState, useCallback } from "react";
import { AnimatePresence } from "motion/react";
import { CheckCircle2, GitFork, ExternalLink, FolderOpen } from "lucide-react";

import { projects, projectCategories } from "../data/projects";

import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import ProjectCard from "./ui/ProjectCard";
import Modal from "./ui/Modal";
import { PlayCircle } from "lucide-react";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const [selectedProject, setSelectedProject] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const openProject = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const closeProject = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <section id="projects" className="section-padding relative">
      <div className="section-container">
        {/* Section heading */}
        <ScrollReveal>
          <SectionHeading
            number="03"
            label="My Work"
            title="Featured projects"
            description="
              A collection of ideas turned into
              real-world applications and experiences.
            "
          />
        </ScrollReveal>

        {/* Category filters */}
        <ScrollReveal delay={0.1}>
          <div
            role="group"
            aria-label="Filter projects"
            className="
              mb-8 flex flex-wrap items-center gap-2
            "
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`
                    cursor-pointer rounded-xl
                    border px-4 py-3
                    text-sm font-medium
                    transition-colors duration-300
                    ${
                      isActive
                        ? "border-primary bg-primary text-white dark:text-[#0D0F12]"
                        : "border-border bg-surface text-muted hover:border-primary hover:text-primary"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Projects grid */}
        <div
          className="
          grid grid-cols-1 gap-6
          md:grid-cols-2
          xl:grid-cols-3
        "
        >
          <AnimatePresence initial={false}>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onViewDetails={openProject}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Project count and GitHub link */}
        <div
          className="
          mt-8 flex flex-wrap items-center
          justify-between gap-4
          border-t border-border pt-5
        "
        >
          <div
            aria-live="polite"
            className="
              flex items-center gap-2
              text-sm text-muted
            "
          >
            <FolderOpen size={18} className="text-primary" />

            <span>
              Showing{" "}
              <span className="font-semibold text-primary">
                {filteredProjects.length}
              </span>{" "}
              of {projects.length} projects
            </span>
          </div>

          <a
            href="https://github.com/Itshari2005"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center gap-2
              text-sm font-medium text-primary
              hover:underline
            "
          >
            View more on GitHub
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* Project details modal */}
      <Modal
        isOpen={modalOpen}
        onClose={closeProject}
        title={selectedProject?.title || "Project details"}
      >
        {selectedProject && (
          <div className="space-y-7">
            {/* Project preview */}
            <div
              className="
    relative aspect-video w-full
    overflow-hidden rounded-2xl
    border border-border bg-soft
  "
            >
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} preview`}
                className="absolute inset-0 block h-full w-full object-contain"
              />
            </div>

            {/* Project overview */}
            <div>
              <p
                className="
                mb-2 font-mono text-xs text-primary
              "
              >
                {selectedProject.category}
              </p>

              <h3
                className="
                font-display text-2xl font-bold
              "
              >
                {selectedProject.subtitle}
              </h3>

              <p
                className="
                mt-3 text-sm leading-relaxed text-muted
              "
              >
                {selectedProject.overview}
              </p>
            </div>

            {/* Key features */}
            <div>
              <h4
                className="
                mb-4 font-display text-lg font-bold
              "
              >
                Key features
              </h4>

              <div className="grid gap-3 sm:grid-cols-2">
                {selectedProject.features.map((feature) => (
                  <div
                    key={feature}
                    className="
                      flex items-start gap-3
                      rounded-xl border border-border
                      bg-background p-3
                    "
                  >
                    <CheckCircle2
                      size={18}
                      className="
                        mt-0.5 shrink-0 text-primary
                      "
                    />

                    <span className="text-sm text-muted">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h4
                className="
                mb-4 font-display text-lg font-bold
              "
              >
                Technologies used
              </h4>

              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-lg bg-soft px-3 py-2
                      text-sm font-medium text-primary
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project links */}
            {(selectedProject.github ||
              selectedProject.live ||
              selectedProject.demoVideo) && (
              <div
                className="
                flex flex-wrap gap-3
                border-t border-border pt-5
              "
              >
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-2
                      rounded-xl border border-border
                      px-5 py-3 text-sm font-medium
                      transition-colors
                      hover:border-primary hover:text-primary
                    "
                  >
                    <GitFork size={18} />
                    Source code
                  </a>
                )}

                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-2
                      rounded-xl bg-primary px-5 py-3
                      text-sm font-medium text-white
                      dark:text-[#0D0F12]
                    "
                  >
                    <ExternalLink size={18} />
                    Live demo
                  </a>
                )}

                {selectedProject.demoVideo && (
                  <a
                    href={selectedProject.demoVideo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
      inline-flex items-center justify-center
      gap-2 rounded-xl bg-primary
      px-5 py-3 text-sm font-semibold
      text-white transition-opacity
      hover:opacity-90
      dark:text-[#0D0F12]
    "
                  >
                    <PlayCircle size={18} />
                    Watch Demo
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
