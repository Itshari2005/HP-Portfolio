import { ArrowUpRight, Heart, Code2 } from "lucide-react";

import { personal, navigation, contact } from "../data/personal";
import SocialIcon from "./ui/SocialIcon";
import { handleAnchorNavigation as handleNavigation } from "../utils/scroll";

const footerNavigation = [
  ...navigation.filter((item) => item.href !== "#contact"),
  {
    label: "Education",
    href: "#education",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="
      relative border-t border-border
      bg-surface
    "
    >
      <div className="section-container">
        {/* Main footer */}
        <div
          className="
          grid grid-cols-1 gap-10 py-12
          sm:grid-cols-2
          lg:grid-cols-[1.5fr_1fr_1fr]
          lg:gap-16 lg:py-16
        "
        >
          {/* Personal branding */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              onClick={(event) => handleNavigation(event, "#home")}
              aria-label="Go to homepage"
              className="
                inline-flex items-center gap-3
              "
            >
              <div
                className="
                flex h-11 w-11 items-center
                justify-center rounded-xl
                bg-primary font-display
                text-lg font-bold text-white
                dark:text-[#0D0F12]
              "
              >
                HP
              </div>

              <span
                className="
                font-display text-xl font-bold
              "
              >
                Hari<span className="text-primary">.</span>
              </span>
            </a>

            <h3
              className="
              mt-5 font-display
              text-lg font-semibold
            "
            >
              {personal.name}
            </h3>

            <p
              className="
              mt-2 text-sm font-medium
              text-primary
            "
            >
              Developer. Designer. Continuous learner.
            </p>

            <p
              className="
              mt-3 max-w-sm text-sm
              leading-relaxed text-muted
            "
            >
              Passionate about building meaningful digital experiences through
              clean code, thoughtful design and continuous learning.
            </p>

            <div
              className="
              mt-5 inline-flex items-center gap-2
              rounded-lg border border-border
              bg-background px-3 py-2
            "
            >
              <Code2 size={16} className="text-primary" />

              <span
                className="
                font-mono text-xs text-muted
              "
              >
                Built with React & Tailwind CSS
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3
              className="
              mb-5 font-display
              text-base font-semibold
            "
            >
              Quick links
            </h3>

            <nav aria-label="Footer navigation">
              <ul
                className="
                grid grid-cols-2 gap-3
                sm:grid-cols-1
              "
              >
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(event) => handleNavigation(event, item.href)}
                      className="
                        text-sm text-muted
                        transition-colors
                        hover:text-primary
                      "
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social links */}
          <div>
            <h3
              className="
              mb-5 font-display
              text-base font-semibold
            "
            >
              Connect
            </h3>

            <ul className="space-y-3">
              {contact.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group inline-flex items-center
                      gap-2 text-sm text-muted
                      transition-colors
                      hover:text-primary
                    "
                  >
                    <SocialIcon name={social.name} size={16} />

                    {social.name}

                    <ArrowUpRight
                      size={14}
                      className="
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom footer */}
        <div
          className="
          flex flex-col items-center
          justify-between gap-4
          border-t border-border py-6
          sm:flex-row
        "
        >
          <p
            className="
            text-center text-xs text-muted
          "
          >
            © {currentYear} {personal.name}. All rights reserved.
          </p>

          <div
            className="
            flex items-center gap-1.5
            text-xs text-muted
          "
          >
            Designed & developed with
            <Heart
              size={14}
              className="
                fill-primary text-primary
              "
            />
            by Hari.
          </div>
        </div>
      </div>
    </footer>
  );
}
