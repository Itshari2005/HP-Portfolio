import { useState } from "react";

const socialIcons = {
  github: {
    file: "github.svg",
    invertDark: true,
    abbreviation: "GH",
  },
  linkedin: {
    file: "linkedin.svg",
    invertDark: false,
    abbreviation: "in",
  },
  leetcode: {
    file: "leetcode.svg",
    invertDark: true,
    abbreviation: "LC",
  },
  hackerrank: {
    file: "hackerrank.svg",
    invertDark: true,
    abbreviation: "HR",
  },
};

export default function SocialIcon({
  name,
  size = 20,
  className = "",
}) {
  const [imageFailed, setImageFailed] = useState(false);

  const icon = socialIcons[name.toLowerCase()];

  if (!icon || imageFailed) {
    return (
      <span
        aria-hidden="true"
        className={`font-mono text-xs font-bold text-primary ${className}`}
      >
        {icon?.abbreviation || name.slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={`/assets/icons/social/${icon.file}`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      onError={() => setImageFailed(true)}
      className={`
        shrink-0 object-contain
        ${icon.invertDark ? "dark:invert" : ""}
        ${className}
      `}
      style={{
        width: size,
        height: size,
      }}
    />
  );
}