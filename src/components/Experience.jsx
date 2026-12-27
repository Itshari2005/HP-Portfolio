import {
  Code2,
  Smartphone,
  Users,
  CalendarDays,
  ArrowUpRight,
  CheckCircle2,
  BriefcaseBusiness,
} from "lucide-react";

import { experiences } from "../data/experience";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

const experienceIcons = {
  code: Code2,
  smartphone: Smartphone,
  users: Users,
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="section-container">
        {/* Section heading */}
        <ScrollReveal>
          <SectionHeading
            number="04"
            label="Experience"
            title="My professional journey"
            description="
              Learning, building and growing
              through hands-on experiences.
            "
          />
        </ScrollReveal>

        {/* Experience timeline */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              bottom-8 left-[23px] top-8
              w-px bg-border
              md:left-[31px]
            "
          />

          <div className="space-y-8">
            {experiences.map((experience, index) => {
              const Icon =
                experienceIcons[experience.icon] || BriefcaseBusiness;

              return (
                <ScrollReveal key={experience.id} delay={index * 0.1}>
                  <div
                    className="
                    relative grid
                    grid-cols-[48px_minmax(0,1fr)]
                    items-start gap-3
                    md:grid-cols-[64px_minmax(0,1fr)]
                    md:gap-6
                  "
                  >
                    {/* Timeline icon */}
                    <div
                      className="
                      relative z-10 flex
                      h-12 w-12 items-center
                      justify-center rounded-2xl
                      border border-border
                      bg-soft text-primary
                      md:h-16 md:w-16
                    "
                    >
                      {experience.logo ? (
                        <img
                          src={experience.logo}
                          alt=""
                          className="
                            h-8 w-8 object-contain
                          "
                        />
                      ) : (
                        <Icon size={24} />
                      )}
                    </div>

                    {/* Experience card */}
                    <article
                      className="
                      bento-card min-w-0
                      p-5 md:p-8
                    "
                    >
                      {/* Header */}
                      <div
                        className="
                        flex flex-wrap items-start
                        justify-between gap-4
                      "
                      >
                        <div>
                          {/* Experience type */}
                          <span
                            className="
                            inline-flex rounded-lg
                            bg-soft px-3 py-1.5
                            text-xs font-medium
                            text-primary
                          "
                          >
                            {experience.type}
                          </span>

                          {/* Role */}
                          <h3
                            className="
                            mt-3 font-display
                            text-xl font-bold
                            md:text-2xl
                          "
                          >
                            {experience.role}
                          </h3>

                          {/* Organization */}
                          <p
                            className="
                            mt-1 text-sm font-medium
                            text-primary md:text-base
                          "
                          >
                            {experience.organization}
                          </p>
                        </div>

                        {/* Duration */}
                        <div
                          className="
                          flex items-center gap-2
                          rounded-lg border
                          border-border bg-background
                          px-3 py-2 text-xs text-muted
                        "
                        >
                          <CalendarDays size={15} />
                          {experience.duration}
                        </div>
                      </div>

                      {/* Description */}
                      <p
                        className="
                        mt-5 text-sm leading-relaxed
                        text-muted md:text-base
                      "
                      >
                        {experience.description}
                      </p>

                      {/* Responsibilities */}
                      <div
                        className="
                        mt-6 border-t
                        border-border pt-5
                      "
                      >
                        <h4
                          className="
                          mb-4 font-display
                          text-sm font-semibold
                        "
                        >
                          Key contributions & learning
                        </h4>

                        <div
                          className="
                          grid gap-3
                          lg:grid-cols-2
                        "
                        >
                          {experience.responsibilities.map((responsibility) => (
                            <div
                              key={responsibility}
                              className="
                                  flex items-start gap-3
                                "
                            >
                              <CheckCircle2
                                size={17}
                                className="
                                    mt-0.5 shrink-0
                                    text-primary
                                  "
                              />

                              <p
                                className="
                                  text-sm leading-relaxed
                                  text-muted
                                "
                              >
                                {responsibility}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Skills */}
                      <div
                        className="
                        mt-6 flex flex-wrap gap-2
                      "
                      >
                        {experience.skills.map((skill) => (
                          <span
                            key={skill}
                            className="
                              rounded-lg border
                              border-border
                              bg-background
                              px-3 py-1.5
                              text-xs text-muted
                            "
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Certificate link */}
                      {experience.certificate && (
                        <div
                          className="
                          mt-6 border-t
                          border-border pt-4
                        "
                        >
                          <a
                            href={experience.certificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                              inline-flex items-center
                              gap-2 text-sm font-medium
                              text-primary hover:underline
                            "
                          >
                            View certificate
                            <ArrowUpRight size={16} />
                          </a>
                        </div>
                      )}
                    </article>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Bottom summary */}
        <ScrollReveal delay={0.2}>
          <div
            className="
            mt-10 flex flex-wrap
            items-center justify-between
            gap-3 border-t border-border pt-5
          "
          >
            <div
              className="
              flex items-center gap-2
              text-sm text-muted
            "
            >
              <BriefcaseBusiness size={18} className="text-primary" />

              <span>
                <span
                  className="
                  font-semibold text-primary
                "
                >
                  {experiences.length}
                </span>{" "}
                professional & leadership experiences
              </span>
            </div>

            <span
              className="
              font-mono text-xs text-muted
            "
            >
              Learning beyond the classroom.
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
