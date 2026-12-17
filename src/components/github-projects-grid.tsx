"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/components/language-provider";
import BlurFade from "@/components/magicui/blur-fade";
import { Icons } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { ProjectPreviewModal } from "@/components/project-preview-modal";
import {
  GitHubRepo,
  mapReposToProjects,
  ProjectCategory,
  ProjectItem,
} from "@/data/github";
import { cn } from "@/lib/utils";

interface GitHubProjectsGridProps {
  initialProjects: ProjectItem[];
  username?: string;
  limit?: number;
  blurFadeDelay?: number;
}

const CACHE_TTL_MS = 2 * 60 * 1000;

export function GitHubProjectsGrid({
  initialProjects,
  username = "rafaelmm16",
  limit = 10,
  blurFadeDelay = 0.04,
}: GitHubProjectsGridProps) {
  const { locale } = useLanguage();
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ProjectCategory
  >("all");
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const cacheKey = `gh_projects_v2_${username}_${limit}`;

    async function syncGithubProjects() {
      try {
        const cachedRaw = sessionStorage.getItem(cacheKey);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            timestamp: number;
            items: ProjectItem[];
          };
          if (
            Date.now() - cached.timestamp < CACHE_TTL_MS &&
            Array.isArray(cached.items) &&
            cached.items.length > 0
          ) {
            setProjects(cached.items);
            return;
          }
        }
      } catch {
        // Ignora erros de acesso ao sessionStorage
      }

      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`,
          {
            headers: {
              Accept: "application/vnd.github.v3+json",
            },
            signal: controller.signal,
          }
        );

        if (!res.ok) return;

        const repos: GitHubRepo[] = await res.json();
        const freshProjects = mapReposToProjects(repos, username, limit);

        if (freshProjects.length > 0) {
          setProjects(freshProjects);
          try {
            sessionStorage.setItem(
              cacheKey,
              JSON.stringify({
                timestamp: Date.now(),
                items: freshProjects,
              })
            );
          } catch {
            // Ignora erro de quota/storage
          }
        }
      } catch {
        // Mantém silenciosamente os projetos do build estático em caso de falha ou abort
      }
    }

    syncGithubProjects();

    return () => controller.abort();
  }, [username, limit]);

  const categoryLabels: Record<"all" | ProjectCategory, string> = {
    all: locale === "pt" ? "Todos" : "All",
    web: "Web",
    mobile: "Mobile",
    automation: locale === "pt" ? "Automação & TI" : "Automation & IT",
    other: locale === "pt" ? "Outros" : "Other",
  };

  const availableCategories = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const p of projects) {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    }
    const ordered: ProjectCategory[] = ["web", "mobile", "automation", "other"];
    return ordered
      .filter((cat) => (counts.get(cat) || 0) > 0)
      .map((cat) => ({ key: cat, count: counts.get(cat) || 0 }));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "all") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="flex flex-col gap-5 w-full">
      {availableCategories.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {[
            { key: "all" as const, label: categoryLabels.all, count: projects.length },
            ...availableCategories.map(({ key, count }) => ({
              key,
              label: categoryLabels[key],
              count,
            })),
          ].map(({ key, label, count }) => {
            const isActive = selectedCategory === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedCategory(key)}
                className={cn(
                  "relative text-xs font-medium px-3.5 py-1.5 rounded-xl border transition-colors cursor-pointer",
                  isActive
                    ? "text-primary-foreground border-transparent"
                    : "bg-background/80 text-muted-foreground border-border hover:text-foreground hover:bg-muted/70"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                  />
                )}
                <span className="relative z-10">
                  {label} ({count})
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-200 mx-auto auto-rows-fr w-full">
        {filteredProjects.map((project, id) => (
          <BlurFade
            key={`${project.title}-${id}`}
            delay={blurFadeDelay * 2 + id * 0.04}
            className="h-full"
          >
            <ProjectCard
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              stars={project.stars}
              onPreview={() => setPreviewProject(project)}
              links={project.links.map((link) => ({
                type: link.type,
                href: link.href,
                icon:
                  link.iconType === "github" ? (
                    <Icons.github className="size-3" />
                  ) : (
                    <Icons.globe className="size-3" />
                  ),
              }))}
            />
          </BlurFade>
        ))}
      </div>
      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
}
