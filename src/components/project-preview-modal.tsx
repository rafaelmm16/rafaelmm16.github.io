/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, FolderGit2, GlobeIcon, Star, X } from "lucide-react";
import Markdown from "react-markdown";
import { Icons } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Badge } from "@/components/ui/badge";
import type { ProjectItem } from "@/data/github";

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  const { locale } = useLanguage();

  useEffect(() => {
    if (!project) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-background/70 backdrop-blur-sm p-0 sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[88dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-border bg-card shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={locale === "pt" ? "Fechar preview" : "Close preview"}
              className="absolute top-3 right-3 z-20 inline-flex size-8 items-center justify-center rounded-full border border-border/80 bg-background/85 backdrop-blur-md text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>

            {project.video ? (
              <video
                src={project.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-56 sm:h-64 object-cover object-top border-b border-border"
              />
            ) : project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 sm:h-64 object-cover object-top border-b border-border"
              />
            ) : (
              <div className="w-full h-40 bg-linear-to-br from-muted/80 via-muted/40 to-indigo-500/10 border-b border-border flex items-center justify-center">
                <FolderGit2 className="size-10 text-muted-foreground/50" />
              </div>
            )}

            <div className="p-6 space-y-5">
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold tracking-tight">
                  {project.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="size-3.5" />
                    {project.dates}
                  </span>
                  {project.language && (
                    <Badge variant="secondary" className="text-[11px] font-medium">
                      {project.language}
                    </Badge>
                  )}
                  {typeof project.stars === "number" && project.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                      <Star className="size-3.5 fill-current" />
                      {project.stars}
                    </span>
                  )}
                </div>
              </div>

              <div className="prose prose-sm max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
                <Markdown>{project.description}</Markdown>
              </div>

              {project.technologies.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {locale === "pt" ? "Tecnologias" : "Technologies"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs font-medium px-2.5 py-0.5"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                  {project.links.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        idx === 0
                          ? "inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-all hover:opacity-90 active:scale-95"
                          : "inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted active:scale-95"
                      }
                    >
                      {item.iconType === "github" ? (
                        <Icons.github className="size-4" />
                      ) : (
                        <GlobeIcon className="size-4" />
                      )}
                      {item.type}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
