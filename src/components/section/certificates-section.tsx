/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Award } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { DATA } from "@/data/resume";
import {
  Timeline,
  TimelineItem,
  TimelineConnectItem,
} from "@/components/timeline";

export default function CertificatesSection() {
  const { locale } = useLanguage();
  if (!DATA.certificates?.length) return null;

  return (
    <section id="certificates" className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-primary-foreground text-sm font-medium">
                {locale === "pt"
                  ? "Certificados & Cursos"
                  : "Certificates & Courses"}
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-2 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
              {locale === "pt"
                ? "Formação complementar"
                : "Continuous learning"}
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              {locale === "pt"
                ? "Imersões práticas, formações técnicas e trilhas de especialização ao longo da minha jornada."
                : "Hands-on bootcamps, technical courses, and specialization tracks along my journey."}
            </p>
          </div>
        </div>
        <Timeline>
          {DATA.certificates.map((cert, index) => (
            <TimelineItem
              key={`${cert.title}-${index}`}
              className="w-full flex items-start justify-between gap-6 sm:gap-10"
            >
              <TimelineConnectItem className="flex items-start justify-center">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={cert.issuer}
                    className="size-10 bg-card z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border object-contain flex-none"
                  />
                ) : (
                  <div className="size-10 bg-card z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border flex items-center justify-center text-muted-foreground flex-none">
                    <Award className="size-4" />
                  </div>
                )}
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-1.5 min-w-0">
                {cert.dates && (
                  <time className="text-xs text-muted-foreground tabular-nums">
                    {cert.dates}
                  </time>
                )}
                {cert.title && (
                  <h3 className="font-semibold leading-snug">{cert.title}</h3>
                )}
                {cert.issuer && (
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                )}
                {cert.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">
                    {cert.description}
                  </p>
                )}
                {cert.links && cert.links.length > 0 && (
                  <div className="mt-1 flex flex-row flex-wrap items-start gap-2">
                    {cert.links.map((link, idx) => (
                      <Link
                        href={link.href}
                        key={idx}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Badge className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground">
                          {link.icon}
                          {link.title}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
