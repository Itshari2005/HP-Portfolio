import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers } from "lucide-react";

import { skills, skillCategories } from "../data/skills";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import SkillCard from "./ui/SkillCard";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All Skills");

  const filteredSkills =
    activeCategory === "All Skills"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="section-padding relative">
      <div className="section-container">
        {/* Section heading */}
        <ScrollReveal>
          <SectionHeading
            number="02"
            label="Technical Skills"
            title="My tech stack"
            description="
              Technologies, frameworks and tools
              I use to bring ideas to life.
            "
          />
        </ScrollReveal>

        {/* Category filters */}
        <ScrollReveal delay={0.1}>
          <div
            role="group"
            aria-label="Filter technical skills"
            className="
              mb-8 flex flex-wrap items-center gap-2
            "
          >
            {skillCategories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`
                    relative isolate overflow-hidden
                    rounded-xl border px-4 py-3
                    text-xs font-medium
                    transition-colors duration-300
                    sm:text-sm
                    ${
                      isActive
                        ? "border-primary text-white dark:text-[#0D0F12]"
                        : "border-border bg-surface text-muted hover:border-primary hover:text-primary"
                    }
                  `}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-skill-filter"
                      className="
                        pointer-events-none absolute
                        inset-0 -z-10 rounded-xl
                        bg-primary
                      "
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}

                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Skills grid */}
        <ScrollReveal delay={0.2}>
          <motion.div
            layout
            className="
              grid grid-cols-2 gap-4
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-5
              xl:grid-cols-6
            "
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </AnimatePresence>
          </motion.div>
        </ScrollReveal>

        {/* Skill count */}
        <div
          className="
          mt-8 flex flex-wrap items-center
          justify-between gap-3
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
            <Layers size={17} className="text-primary" />

            <span>
              Showing{" "}
              <span className="font-semibold text-primary">
                {filteredSkills.length}
              </span>{" "}
              of {skills.length} technologies
            </span>
          </div>

          <span
            className="
            font-mono text-xs text-muted
          "
          >
            Always learning. Always evolving.
          </span>
        </div>
      </div>
    </section>
  );
}
