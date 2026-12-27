import { useState } from "react";
import { motion } from "motion/react";

const ICON_BASE = "/assets/icons/skills/";

export default function SkillCard({ skill }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.25 }}
      className="
        group relative flex min-h-[165px]
        flex-col items-center justify-center
        overflow-hidden rounded-2xl
        border border-border bg-surface
        p-5 text-center
        transition-colors duration-300
        hover:border-primary
      "
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-10 -top-10 h-28 w-28
          rounded-full bg-primary/10
          opacity-0 blur-2xl
          transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Technology logo */}
      <div
        className="
        relative mb-4 flex h-16 w-16
        items-center justify-center
        transition-transform duration-300
        group-hover:scale-110
      "
      >
        {skill.icon && !imageFailed ? (
          <img
            src={`${ICON_BASE}${skill.icon}`}
            alt=""
            width="48"
            height="48"
            loading="lazy"
            onError={() => setImageFailed(true)}
            className={`
              h-12 w-12 object-contain
              ${skill.invertDark ? "dark:invert" : ""}
            `}
          />
        ) : (
          <div
            className="
            flex h-14 w-14 items-center
            justify-center rounded-xl
            bg-soft font-mono text-xl
            font-bold text-primary
          "
          >
            {skill.abbreviation || skill.name.slice(0, 2)}
          </div>
        )}
      </div>

      {/* Technology name */}
      <h3
        className="
        relative font-display text-sm
        font-semibold transition-colors
        group-hover:text-primary
        sm:text-base
      "
      >
        {skill.name}
      </h3>

      {/* Category */}
      <p className="mt-1 text-xs text-muted">{skill.category}</p>
    </motion.div>
  );
}
