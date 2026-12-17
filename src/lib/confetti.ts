"use client";

import confetti from "canvas-confetti";

export function fireSubtleConfetti() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  confetti({
    particleCount: 38,
    spread: 62,
    startVelocity: 28,
    gravity: 0.9,
    ticks: 140,
    origin: { y: 0.72 },
    colors: ["#0ea5e9", "#6366f1", "#10b981", "#f59e0b"],
    disableForReducedMotion: true,
  });
}
