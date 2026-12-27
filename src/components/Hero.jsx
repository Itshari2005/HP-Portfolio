import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Code2,
  Palette,
  MapPin,
  Mouse,
} from "lucide-react";
import { personal } from "../data/personal";
import SocialIcon from "./ui/SocialIcon";
import { handleAnchorNavigation } from "../utils/scroll";

const socialLinks = [
  {
    label: "GitHub",
    href: personal.socials.github,
  },
  {
    label: "LinkedIn",
    href: personal.socials.linkedin,
  },
  {
    label: "HackerRank",
    href: personal.socials.hackerrank,
  },
  {
    label: "LeetCode",
    href: personal.socials.leetcode,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setRoleIndex((previous) => (previous + 1) % personal.roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section
      id="home"
      className="
        relative flex min-h-screen
        flex-col justify-center
        overflow-hidden pb-12 pt-32
      "
    >
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-20 h-[500px] w-[500px]
          rounded-full bg-primary/10 blur-[120px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 bottom-0 h-[350px] w-[350px]
          rounded-full bg-primary/5 blur-[100px]
        "
      />

      <div
        className="
        section-container relative z-10
        grid items-center gap-16
        lg:grid-cols-[1.2fr_1fr]
      "
      >
        {/* Left: Introduction */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="flex flex-col items-start"
        >
          {/* Availability */}
          <motion.div
            variants={itemVariants}
            className="
              mb-7 inline-flex items-center gap-2
              rounded-full border border-primary/20
              bg-soft px-4 py-2
              text-xs font-medium text-primary
            "
          >
            <span className="relative flex h-2 w-2">
              <span
                className="
                absolute inline-flex h-full w-full
                animate-ping rounded-full
                bg-primary opacity-60
              "
              />

              <span
                className="
                relative inline-flex h-2 w-2
                rounded-full bg-primary
              "
              />
            </span>

            {personal.availability}
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mb-3 text-lg font-medium text-muted"
          >
            Hey there! I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="
              font-display text-5xl font-bold
              leading-[1.1] tracking-tight
              sm:text-6xl xl:text-7xl
            "
          >
            {personal.displayName}
            <span className="text-primary">.</span>
          </motion.h1>

          {/* Animated professional roles */}
          <motion.div
            variants={itemVariants}
            className="mt-5 min-h-[64px] sm:min-h-[48px]"
          >
            <AnimatePresence mode="wait">
              <motion.h2
                key={roleIndex}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                }}
                className="
                  font-display text-2xl font-semibold
                  text-primary sm:text-3xl
                "
              >
                {personal.roles[roleIndex]}
              </motion.h2>
            </AnimatePresence>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="
              mt-3 max-w-xl text-base
              leading-relaxed text-muted sm:text-lg
            "
          >
            {personal.description}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              onClick={(event) => handleAnchorNavigation(event, "#projects")}
              className="
                group inline-flex items-center gap-3
                rounded-xl bg-primary px-6 py-4
                text-sm font-semibold text-white
                transition-all hover:-translate-y-1
                hover:shadow-lg dark:text-[#0D0F12]
              "
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="
                  transition-transform
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />
            </a>

            {personal.resume ? (
              <a
                href={personal.resume}
                download
                className="
                  inline-flex items-center gap-3
                  rounded-xl border border-border
                  bg-surface px-6 py-4
                  text-sm font-semibold
                  transition-colors hover:border-primary
                  hover:text-primary
                "
              >
                Download Resume
                <Download size={18} />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Resume will be added later"
                className="
                  inline-flex items-center gap-3
                  rounded-xl border border-border
                  bg-surface px-6 py-4
                  text-sm font-semibold
                  opacity-60 disabled:cursor-not-allowed
                "
              >
                Download Resume
                <Download size={18} />
              </button>
            )}
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <span className="mr-2 text-xs font-medium text-muted">
              Find me on
            </span>

            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="
        flex h-11 w-11 items-center
        justify-center rounded-xl
        border border-border bg-surface
        text-muted transition-all duration-300
        hover:-translate-y-1 hover:border-primary
        hover:text-primary
      "
              >
                <SocialIcon name={label} size={20} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Profile picture */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="
            relative mx-auto w-full max-w-[420px]
            px-4 sm:px-0
          "
        >
          {/* Decorative outline */}
          <div
            aria-hidden="true"
            className="
              absolute inset-0 rotate-3
              rounded-[36px] border-2
              border-dashed border-primary/30
            "
          />

          {/* Profile frame */}
          <div
            className="
            relative overflow-hidden
            rounded-[32px] border border-border
            bg-surface p-3 shadow-xl
          "
          >
            <img
              src={personal.profileImage}
              alt={personal.displayName}
              width="600"
              height="700"
              className="
                aspect-[6/7] w-full
                rounded-[24px] object-cover
              "
            />
          </div>

          {/* Floating development card */}
          <motion.div
            animate={reduceMotion ? {} : { y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute -left-2 top-12
              flex items-center gap-3 rounded-2xl
              border border-border bg-surface/95
              p-3 shadow-lg backdrop-blur-lg
              sm:-left-10
            "
          >
            <div
              className="
              rounded-xl bg-soft p-3 text-primary
            "
            >
              <Code2 size={22} />
            </div>

            <div>
              <p className="text-xs font-semibold">Development</p>
              <p className="text-[10px] text-muted">MERN Stack</p>
            </div>
          </motion.div>

          {/* Floating design card */}
          <motion.div
            animate={reduceMotion ? {} : { y: [0, 8, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute -right-2 bottom-16
              flex items-center gap-3 rounded-2xl
              border border-border bg-surface/95
              p-3 shadow-lg backdrop-blur-lg
              sm:-right-10
            "
          >
            <div
              className="
              rounded-xl bg-soft p-3 text-primary
            "
            >
              <Palette size={22} />
            </div>

            <div>
              <p className="text-xs font-semibold">Design</p>
              <p className="text-[10px] text-muted">UI/UX & Figma</p>
            </div>
          </motion.div>

          {/* Location */}
          <div
            className="
            mt-6 flex items-center justify-center
            gap-2 text-sm text-muted
          "
          >
            <MapPin size={16} className="text-primary" />
            {personal.location}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(event) => handleAnchorNavigation(event, "#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="
          relative mx-auto mt-16 flex
          flex-col items-center gap-2
          text-xs text-muted transition-colors
          hover:text-primary
        "
      >
        <Mouse size={23} className="text-primary" />

        <span>Scroll to explore</span>

        <motion.span
          animate={reduceMotion ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={15} />
        </motion.span>
      </motion.a>
    </section>
  );
}
