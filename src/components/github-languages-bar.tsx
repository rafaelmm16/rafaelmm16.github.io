"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/components/language-provider";
import type { ProjectItem } from "@/data/github";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  PowerShell: "#012456",
  Java: "#b07219",
  Go: "#00ADD8",
  HTML: "#e34c26",
  CSS: "#563d7c",
  C: "#555555",
  "C++": "#f34b7d",
  Shell: "#89e051",
  PHP: "#4F5D95",
};

interface GitHubLanguagesBarProps {
  projects: readonly ProjectItem[];
}

export function GitHubLanguagesBar({ projects }: GitHubLanguagesBarProps) {
  const { locale } = useLanguage();

  const stats = useMemo(() => {
    const counts = new Map<string, number>();

    for (const project of projects) {
      const lang = project.language?.trim();
      if (lang) {
        counts.set(lang, (counts.get(lang) || 0) + 1);
      }
    }

    const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
    if (total === 0) return [];

    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / total) * 1000) / 10,
        color: LANGUAGE_COLORS[name] || "#6366f1",
      }));
  }, [projects]);

  if (stats.length === 0) return null;

  return (
    <div className="rounded-xl border border-border/80 bg-card/60 backdrop-blur-xs p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {locale === "pt"
            ? "Principais Linguagens nos Repositórios"
            : "Top Repository Languages"}
        </span>
        <span className="text-[11px] text-muted-foreground tabular-nums">
          {projects.length}{" "}
          {locale === "pt" ? "projetos analisados" : "projects analyzed"}
        </span>
      </div>

      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted/70 gap-0.5">
        {stats.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: idx * 0.06,
              ease: "easeOut",
            }}
            style={{
              width: `${item.percent}%`,
              backgroundColor: item.color,
              transformOrigin: "left",
            }}
            title={`${item.name}: ${item.percent}%`}
            className="h-full first:rounded-l-full last:rounded-r-full"
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        {stats.map((item) => (
          <div
            key={item.name}
            className="inline-flex items-center gap-1.5 text-xs"
          >
            <span
              className="size-2.5 rounded-full shrink-0 ring-1 ring-black/10 dark:ring-white/15"
              style={{ backgroundColor: item.color }}
            />
            <span className="font-medium text-foreground">{item.name}</span>
            <span className="text-muted-foreground tabular-nums">
              {item.percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
