"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface RotatingRoleProps {
  roles: readonly string[];
  intervalMs?: number;
}

export function RotatingRole({ roles, intervalMs = 2800 }: RotatingRoleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (roles.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [roles.length, intervalMs]);

  const current = roles[index % roles.length] ?? roles[0];

  return (
    <span className="relative inline-flex h-6 items-center overflow-hidden align-middle">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current}
          initial={{ y: 12, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -12, opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="inline-block font-medium text-foreground"
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
