/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ArrowUpRight, ChevronDown, ChevronRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);
  const initials = alt
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex items-center justify-center text-[11px] font-semibold text-muted-foreground flex-none">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-card overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  const { locale } = useLanguage();
  const defaultOpenKey = DATA.work[0] ? `${DATA.work[0].company}-0` : undefined;

  return (
    <div className="relative pl-6 sm:pl-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-3 bottom-3 w-px -translate-x-1/2 bg-linear-to-b from-indigo-500/50 via-border to-transparent"
      />
      <Accordion
        type="single"
        collapsible
        defaultValue={defaultOpenKey}
        className="w-full grid gap-4"
      >
        {DATA.work.map((work, index) => {
          const itemKey = `${work.company}-${index}`;
          const isCurrent = work.end === "Atualmente" || !work.end;
          const endLabel =
            work.end === "Atualmente" && locale === "en"
              ? "Present"
              : (work.end ?? (locale === "pt" ? "Atualmente" : "Present"));

          return (
            <AccordionItem
              key={itemKey}
              value={itemKey}
              className="relative border-b-0 grid gap-2 rounded-xl p-2.5 -mx-2.5 transition-colors hover:bg-muted/45"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -left-1.5 sm:-left-2.5 top-6 z-10 flex size-2.5 -translate-x-1/2 items-center justify-center rounded-full ring-4 ring-background",
                  isCurrent
                    ? "bg-emerald-500"
                    : "bg-muted-foreground/40"
                )}
              >
                {isCurrent && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
              </span>
            <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
              <div className="flex items-center gap-x-3 justify-between w-full text-left">
                <div className="flex items-center gap-x-3 flex-1 min-w-0">
                  <LogoImage src={work.logoUrl} alt={work.company} />
                  <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                    <div className="font-semibold leading-none flex items-center gap-2">
                      <span className="truncate">{work.company}</span>
                      <span className="relative inline-flex items-center w-3.5 h-3.5 shrink-0">
                        <ChevronRight
                          className={cn(
                            "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                            "translate-x-0 opacity-0",
                            "group-hover:translate-x-1 group-hover:opacity-100",
                            "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                          )}
                        />
                        <ChevronDown
                          className={cn(
                            "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                            "opacity-0 rotate-0",
                            "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                          )}
                        />
                      </span>
                    </div>
                    <div className="font-sans text-sm text-muted-foreground">
                      {work.title}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                  <span>
                    {work.start} - {endLabel}
                  </span>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-0 ml-11 md:ml-13 text-xs sm:text-sm text-muted-foreground leading-relaxed space-y-2">
              <p>{work.description}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground/80">
                {work.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3" />
                    {work.location}
                  </span>
                )}
                {work.href && (
                  <Link
                    href={work.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground hover:underline underline-offset-4"
                  >
                    {locale === "pt" ? "Visitar site" : "Visit website"}
                    <ArrowUpRight className="size-3" />
                  </Link>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
      </Accordion>
    </div>
  );
}
