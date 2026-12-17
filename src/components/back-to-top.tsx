"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export function BackToTop() {
  const { locale } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 320);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const label = locale === "pt" ? "Voltar ao topo" : "Back to top";

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={label}
          title={label}
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="group fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex size-10 items-center justify-center rounded-full border border-border/80 bg-card/85 text-muted-foreground shadow-lg backdrop-blur-md transition-colors hover:border-indigo-500/40 hover:bg-card hover:text-foreground active:scale-95 cursor-pointer"
        >
          <ArrowUp className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
