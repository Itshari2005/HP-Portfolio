import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { ArrowUp } from "lucide-react";
import { scrollToTop } from "../../utils/scroll";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          title="Back to top"
          onClick={scrollToTop}
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 20,
            scale: shouldReduceMotion ? 1 : 0.8,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 20,
            scale: shouldReduceMotion ? 1 : 0.8,
          }}
          transition={{ duration: 0.25 }}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
          className="
            fixed bottom-5 right-5 z-40
            flex h-12 w-12 cursor-pointer
            items-center justify-center
            rounded-2xl bg-primary
            text-white shadow-lg
            shadow-primary/20
            transition-colors
            hover:opacity-90
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-primary
            dark:text-[#0D0F12]
            md:bottom-8 md:right-8
            md:h-14 md:w-14
          "
        >
          <ArrowUp size={23} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
