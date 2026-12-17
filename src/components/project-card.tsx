/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, FolderGit2, GlobeIcon, Star } from "lucide-react";
import Link from "next/link";
import { type MouseEvent, useState } from "react";
import Markdown from "react-markdown";

function ProjectMediaBanner({
  src,
  video,
  alt,
}: {
  src?: string;
  video?: string;
  alt: string;
}) {
  const [imageError, setImageError] = useState(false);

  if (video) {
    return (
      <div className="overflow-hidden">
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-44 object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  if (src && !imageError) {
    return (
      <div className="overflow-hidden">
        <img
          src={src}
          alt={alt}
          className="w-full h-44 object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          onError={() => setImageError(true)}
        />
      </div>
    );
  }

  return (
    <div className="w-full h-32 bg-linear-to-br from-muted/70 via-muted/40 to-indigo-500/5 border-b border-border/60 relative overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-40 dark:opacity-25 transition-opacity duration-300 group-hover:opacity-65"
        style={{
          backgroundImage:
            "radial-gradient(var(--foreground) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />
      <FolderGit2 className="size-8 text-muted-foreground/45 relative z-10 transition-all duration-300 group-hover:scale-110 group-hover:text-indigo-500/70 dark:group-hover:text-indigo-400/80" />
    </div>
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  stars?: number;
  links?: readonly {
    icon?: React.ReactNode;
    type: string;
    href: string;
  }[];
  onPreview?: () => void;
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  stars,
  links,
  onPreview,
  className,
}: Props) {
  const hasValidLink = Boolean(
    href &&
      href !== "#" &&
      href !== "https://" &&
      href !== "http://" &&
      href.trim() !== ""
  );

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={onPreview}
      role={onPreview ? "button" : undefined}
      tabIndex={onPreview ? 0 : undefined}
      onKeyDown={
        onPreview
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onPreview();
              }
            }
          : undefined
      }
      className={cn(
        "group spotlight-card relative flex flex-col h-full border border-border/80 bg-card/85 backdrop-blur-xs rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5",
        onPreview && "cursor-pointer",
        className
      )}
    >
      <div className="relative shrink-0">
        {!onPreview && hasValidLink ? (
          <Link
            href={href!}
            target={href?.startsWith("http") ? "_blank" : undefined}
            rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            prefetch={false}
            className="block cursor-pointer"
          >
            <ProjectMediaBanner src={image} video={video} alt={title} />
          </Link>
        ) : (
          <ProjectMediaBanner src={image} video={video} alt={title} />
        )}
        {links && links.length > 0 && (
          <div className="absolute top-2.5 right-2.5 flex flex-wrap gap-1.5 z-20">
            {links.map((item, idx) => (
              <Link
                href={item.href || "#"}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                prefetch={false}
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                  variant="default"
                >
                  {item.icon || <GlobeIcon className="size-3" />}
                  {item.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold leading-snug">{title}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
              <time>{dates}</time>
              {typeof stars === "number" && stars > 0 && (
                <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-medium">
                  <Star className="size-3 fill-current" />
                  {stars}
                </span>
              )}
            </div>
          </div>
          {hasValidLink && (
            <Link
              href={href!}
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
              prefetch={false}
              onClick={(e) => e.stopPropagation()}
              className="text-muted-foreground hover:text-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm shrink-0"
              aria-label={`Abrir ${title}`}
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto pt-1">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
