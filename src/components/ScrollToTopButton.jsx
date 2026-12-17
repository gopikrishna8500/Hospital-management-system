
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 350);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{
            scale: 1.1,
            y: -4,
          }}
          whileTap={{
            scale: 0.9,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          aria-label="Scroll to top"
          title="Back to Top"
          className="group fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-teal-600 to-teal-800 text-white shadow-xl shadow-teal-900/25 transition-all duration-300 hover:from-teal-500 hover:to-cyan-600 hover:shadow-teal-500/30 sm:bottom-8 sm:right-8 sm:h-14 sm:w-14"
        >
          <span className="absolute inset-0 rounded-full bg-teal-400/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />

          <ArrowUp
            size={23}
            strokeWidth={2.5}
            className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton;
