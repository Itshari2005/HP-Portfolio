import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "./ui/ThemeToggle";
import { navigation, personal } from "../data/personal";
import { handleAnchorNavigation } from "../utils/scroll";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const handleNavigation = (event, href) => {
    if (handleAnchorNavigation(event, href)) {
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navigation
        .map((item) => document.querySelector(item.href))
        .filter(Boolean);

      let current = "home";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 150) {
          current = section.id;
        }
      });

      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

      if (isAtBottom && sections.length > 0) {
        current = sections[sections.length - 1].id;
      }

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <nav
        aria-label="Main navigation"
        className={`
          mx-auto max-w-[1200px]
          rounded-2xl border border-border
          bg-surface/85 backdrop-blur-xl
          transition-shadow duration-300
          ${scrolled ? "shadow-lg" : "shadow-sm"}
        `}
      >
        <div
          className="
          flex h-[72px] items-center
          justify-between px-5 lg:px-7
        "
        >
          {/* Logo */}
          <a
            href="#home"
            className="font-display text-3xl font-bold tracking-tight"
            onClick={(event) => handleNavigation(event, "#home")}
          >
            {personal.initials}
            <span className="text-primary">.</span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleNavigation(event, item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`
  relative isolate cursor-pointer
  rounded-lg px-4 py-2
  text-sm font-medium
  transition-colors duration-200
  ${isActive ? "text-primary" : "text-muted hover:text-heading"}
`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-navigation"
                      className="
                        pointer-events-none absolute inset-0 -z-10
  rounded-lg bg-soft
                      "
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}

                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right-side actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            <a
              href="#contact"
              onClick={(event) => handleNavigation(event, "#contact")}
              className="
    hidden lg:flex items-center gap-2
    rounded-xl bg-primary px-4 py-3
    text-sm font-semibold text-white
    transition-opacity hover:opacity-85
    dark:text-[#0D0F12]
  "
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="
                flex h-11 w-11 items-center
                justify-center rounded-full
                border border-border bg-surface
                lg:hidden
              "
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="space-y-1 border-t border-border p-4">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) => handleNavigation(event, item.href)}
                    className={`
                      block rounded-xl px-4 py-3
                      text-sm font-medium
                      ${
                        activeSection === item.href.slice(1)
                          ? "bg-soft text-primary"
                          : "text-muted hover:bg-soft"
                      }
                    `}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
