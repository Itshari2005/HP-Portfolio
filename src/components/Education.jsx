import {
  GraduationCap,
  BookOpen,
  School,
  CalendarDays,
  MapPin,
  Trophy,
} from "lucide-react";

import { education } from "../data/education";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

const educationIcons = {
  graduation: GraduationCap,
  book: BookOpen,
  school: School,
};

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="section-container">
        {/* Section heading */}
        <ScrollReveal>
          <SectionHeading
            number="05"
            label="Education"
            title="My academic journey"
            description="
              The foundation behind my technical
              knowledge and personal growth.
            "
          />
        </ScrollReveal>

        {/* Education bento grid */}
        <div
          className="
          grid grid-cols-1 gap-6
          lg:grid-cols-2 lg:grid-rows-2
        "
        >
          {education.map((item, index) => {
            const Icon = educationIcons[item.icon] || GraduationCap;

            return (
              <ScrollReveal
                key={item.id}
                delay={index * 0.1}
                className={item.featured ? "lg:row-span-2" : ""}
              >
                <article
                  className="
                  bento-card group relative
                  flex h-full flex-col
                  overflow-hidden p-6 md:p-8
                "
                >
                  {/* Decorative background */}
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      -right-16 -top-16
                      h-48 w-48 rounded-full
                      bg-primary/5 blur-3xl
                    "
                  />

                  {/* Icon and education level */}
                  <div
                    className="
                    relative flex flex-wrap
                    items-center justify-between
                    gap-3
                  "
                  >
                    <div
                      className="
                      flex h-14 w-14
                      items-center justify-center
                      rounded-2xl bg-soft
                      text-primary
                      transition-transform
                      duration-300
                      group-hover:scale-110
                    "
                    >
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt=""
                          className="
                            h-9 w-9 object-contain
                          "
                        />
                      ) : (
                        <Icon size={28} />
                      )}
                    </div>

                    <span
                      className="
                      rounded-lg border
                      border-border bg-background
                      px-3 py-1.5
                      font-mono text-xs text-primary
                    "
                    >
                      {item.level}
                    </span>
                  </div>

                  {/* Degree */}
                  <h3
                    className={`
                    relative mt-6 font-display
                    font-bold
                    ${item.featured ? "text-2xl md:text-3xl" : "text-xl"}
                  `}
                  >
                    {item.degree}
                  </h3>

                  {/* Institution */}
                  <p
                    className="
                    mt-2 text-sm font-medium
                    text-primary md:text-base
                  "
                  >
                    {item.institution}
                  </p>

                  {/* Duration and location */}
                  <div
                    className="
                    mt-4 flex flex-wrap
                    items-center gap-x-5 gap-y-2
                  "
                  >
                    <div
                      className="
                      flex items-center gap-2
                      text-xs text-muted
                    "
                    >
                      <CalendarDays size={15} />
                      {item.duration}
                    </div>

                    {item.location && (
                      <div
                        className="
                        flex items-center gap-2
                        text-xs text-muted
                      "
                      >
                        <MapPin size={15} />
                        {item.location}
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  {item.description && (
                    <p
                      className="
                      mt-6 text-sm leading-relaxed
                      text-muted md:text-base
                    "
                    >
                      {item.description}
                    </p>
                  )}

                  {/* Academic highlights */}
                  {item.highlights.length > 0 && (
                    <div className="mt-6">
                      <h4
                        className="
                        mb-3 font-display
                        text-sm font-semibold
                      "
                      >
                        Academic highlights
                      </h4>

                      <div
                        className="
                        flex flex-wrap gap-2
                      "
                      >
                        {item.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="
                                rounded-lg border
                                border-border
                                bg-background
                                px-3 py-1.5
                                text-xs text-muted
                              "
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Academic score */}
                  <div className="mt-auto pt-6">
                    <div
                      className="
                      rounded-2xl border
                      border-border bg-background
                      p-4 md:p-5
                    "
                    >
                      <p
                        className="
                        font-mono text-xs
                        uppercase tracking-wider
                        text-muted
                      "
                      >
                        {item.scoreLabel}
                      </p>

                      <div
                        className="
                        mt-2 flex items-baseline
                        gap-1
                      "
                      >
                        <span
                          className={`
                          font-display font-bold
                          text-primary
                          ${item.featured ? "text-5xl" : "text-4xl"}
                        `}
                        >
                          {item.score}
                        </span>

                        <span
                          className="
                          text-lg font-medium
                          text-muted
                        "
                        >
                          {item.scoreMax}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Academic achievement */}
                  {item.achievement && (
                    <div
                      className="
                      mt-4 flex items-center
                      gap-3 rounded-xl
                      bg-soft p-3
                    "
                    >
                      <Trophy
                        size={20}
                        className="
                          shrink-0 text-primary
                        "
                      />

                      <p
                        className="
                        text-xs font-medium
                        text-primary sm:text-sm
                      "
                      >
                        {item.achievement}
                      </p>
                    </div>
                  )}
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom summary */}
        <ScrollReveal delay={0.2}>
          <div
            className="
            mt-8 flex flex-wrap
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
              <GraduationCap size={18} className="text-primary" />

              <span>A journey of continuous learning</span>
            </div>

            <span
              className="
              font-mono text-xs text-muted
            "
            >
              Knowledge into practice.
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
