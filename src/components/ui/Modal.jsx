import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

export default function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }

      // Keep keyboard focus inside the modal
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex="0"]',
        );

        if (!focusable?.length) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (
          event.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === dialogRef.current)
        ) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleKeyDown);

      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-black/60 p-4 backdrop-blur-sm
          "
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            className="
              relative max-h-[90dvh]
              w-full max-w-3xl
              overflow-y-auto rounded-3xl
              border border-border bg-surface
              text-heading shadow-2xl outline-none
            "
          >
            {/* Modal header */}
            <div
              className="
              sticky top-0 z-10 flex
              items-center justify-between gap-4
              border-b border-border
              bg-surface/95 px-6 py-4
              backdrop-blur-md
            "
            >
              <h2
                className="
                font-display text-lg font-bold
              "
              >
                {title}
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="
                  cursor-pointer rounded-xl
                  border border-border p-2
                  text-muted transition-colors
                  hover:border-primary hover:text-primary
                "
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal content */}
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
