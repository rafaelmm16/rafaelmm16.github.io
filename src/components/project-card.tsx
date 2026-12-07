/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, FolderGit2, GlobeIcon, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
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
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-44 object-cover object-top"
      />
    );
  }

  if (src && !imageError) {
    return (
      <img
        src={src}
        alt={alt}
        className="w-full h-44 object-cover object-top"
        onError={() => setImageError(true)}
      />
    );
  }

  return (
    <div className="w-full h-32 bg-muted/50 border-b border-border/60 relative overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-40 dark:opacity-25"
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
      <FolderGit2 className="size-8 text-muted-foreground/40 relative z-10" />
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
  className,
}: Props) {
  const hasValidLink = Boolean(
    href &&
      href !== "#" &&
      href !== "https://" &&
      href !== "http://" &&
      href.trim() !== ""
  );

  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border bg-card rounded-xl overflow-hidden hover:ring-2 hover:ring-muted transition-all duration-200",
        className
      )}
    >
      <div className="relative shrink-0">
        {hasValidLink ? (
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
              className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm shrink-0"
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
