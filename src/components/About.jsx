
import {
  UserRound,
  GraduationCap,
  MapPin,
  Code2,
  Palette,
  Users,
  Quote,
  ArrowUpRight,
} from 'lucide-react'

import { about } from '../data/personal'
import SectionHeading from './ui/SectionHeading'
import ScrollReveal from './ui/ScrollReveal'

const interestIcons = {
  development: Code2,
  design: Palette,
  leadership: Users,
}

export default function About() {
  return (
    <section
      id="about"
      className="section-padding relative"
    >
      <div className="section-container">

        {/* Section heading */}
        <ScrollReveal>
          <SectionHeading
            number="01"
            label="About Me"
            title="A little about me"
            description="The person behind the pixels and the code."
          />
        </ScrollReveal>

        {/* Bento grid */}
        <div className="
          grid auto-rows-auto grid-cols-1
          gap-5 md:grid-cols-2 lg:grid-cols-3
        ">

          {/* Biography */}
          <ScrollReveal
            className="
              bento-card relative overflow-hidden
              p-7 sm:p-9
              md:col-span-2 lg:row-span-2
            "
          >
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-20 -top-20 h-64 w-64
                rounded-full bg-primary/5 blur-3xl
              "
            />

            <div className="relative flex h-full flex-col">

              <div className="
                mb-6 flex h-14 w-14 items-center
                justify-center rounded-2xl
                bg-soft text-primary
              ">
                <UserRound size={27} />
              </div>

              <h3 className="
                mb-5 font-display text-2xl font-bold
              ">
                {about.heading}
              </h3>

              <div className="
                space-y-4 text-base
                leading-relaxed text-muted
              ">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap gap-2">
                  {about.traits.map((trait) => (
                    <span
                      key={trait}
                      className="
                        rounded-full border border-primary/10
                        bg-soft px-4 py-2
                        text-xs font-medium text-primary
                      "
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </ScrollReveal>

          {/* Education card */}
          <ScrollReveal
            delay={0.1}
            className="bento-card flex flex-col p-7"
          >
            <div className="
              mb-5 flex items-start justify-between
            ">
              <div className="
                flex h-12 w-12 items-center
                justify-center rounded-xl
                bg-soft text-primary
              ">
                <GraduationCap size={25} />
              </div>

              <ArrowUpRight
                size={19}
                className="text-muted"
                aria-hidden="true"
              />
            </div>

            <span className="
              mb-2 font-mono text-xs
              uppercase tracking-wider text-muted
            ">
              Education
            </span>

            <h3 className="
              font-display text-3xl font-bold
            ">
              {about.education.degree}
            </h3>

            <p className="
              mt-3 text-sm leading-relaxed text-muted
            ">
              {about.education.institution}
            </p>
          </ScrollReveal>

          {/* Location card */}
          <ScrollReveal
            delay={0.2}
            className="
              bento-card relative overflow-hidden p-7
            "
          >
            <div
              aria-hidden="true"
              className="
                absolute -bottom-8 -right-8
                text-primary/5
              "
            >
              <MapPin size={160} strokeWidth={1} />
            </div>

            <div className="relative">
              <div className="
                mb-5 flex h-12 w-12 items-center
                justify-center rounded-xl
                bg-soft text-primary
              ">
                <MapPin size={25} />
              </div>

              <span className="
                font-mono text-xs uppercase
                tracking-wider text-muted
              ">
                Based in
              </span>

              <h3 className="
                mt-2 font-display text-2xl font-bold
              ">
                {about.location.city}
              </h3>

              <p className="mt-2 text-sm text-muted">
                {about.location.region}
              </p>
            </div>
          </ScrollReveal>

          {/* Interest cards */}
          {about.interests.map((interest, index) => {
            const Icon = interestIcons[interest.icon]

            return (
              <ScrollReveal
                key={interest.title}
                delay={index * 0.1}
                className="
                  bento-card group flex flex-col p-7
                "
              >
                <div className="
                  mb-6 flex items-center justify-between
                ">
                  <div className="
                    flex h-12 w-12 items-center
                    justify-center rounded-xl
                    bg-soft text-primary
                    transition-transform duration-300
                    group-hover:scale-110
                  ">
                    <Icon size={24} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="
                      text-muted transition-colors
                      group-hover:text-primary
                    "
                    aria-hidden="true"
                  />
                </div>

                <h3 className="
                  font-display text-xl font-bold
                ">
                  {interest.title}
                </h3>

                <p className="
                  mt-2 text-xs font-medium text-primary
                ">
                  {interest.subtitle}
                </p>

                <p className="
                  mt-4 text-sm leading-relaxed text-muted
                ">
                  {interest.description}
                </p>
              </ScrollReveal>
            )
          })}

          {/* Personal quote */}
          <ScrollReveal
            className="
              relative overflow-hidden rounded-3xl
              border border-primary/15 bg-soft
              p-8 md:col-span-2 lg:col-span-3
              sm:p-10
            "
          >
            <div
              aria-hidden="true"
              className="
                absolute -bottom-12 -right-8
                rotate-12 text-primary/10
              "
            >
              <Quote size={200} />
            </div>

            <div className="
              relative flex flex-col gap-5
              sm:flex-row sm:items-center
            ">
              <div className="
                flex h-14 w-14 shrink-0 items-center
                justify-center rounded-2xl
                bg-primary text-white
                dark:text-[#0D0F12]
              ">
                <Quote size={27} />
              </div>

              <div>
                <p className="
                  mb-2 font-mono text-xs
                  uppercase tracking-widest text-primary
                ">
                  My Philosophy
                </p>

                <p className="
                  max-w-3xl font-display text-xl
                  font-semibold leading-relaxed
                  sm:text-2xl
                ">
                  {about.quote}
                </p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  )
}
