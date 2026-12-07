/* eslint-disable @next/next/no-img-element */
"use client";

import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { GitHubCalendarBlock } from "@/components/github-calendar";
import { GitHubProjectsGrid } from "@/components/github-projects-grid";
import { useLanguage } from "@/components/language-provider";
import CertificatesSection from "@/components/section/certificates-section";
import ContactSection from "@/components/section/contact-section";
import WorkSection from "@/components/section/work-section";
import { getSkillIcon } from "@/components/skill-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ProjectItem } from "@/data/github";
import { DATA } from "@/data/resume";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

const SKILL_CATEGORY_EN: Record<string, string> = {
  "Front-end & Mobile": "Front-end & Mobile",
  "Back-end, Automação & Dados": "Back-end, Automation & Data",
  "Infraestrutura, Ferramentas & Competências":
    "Infrastructure, Tools & Soft Skills",
};

interface HomeContentProps {
  projects: ProjectItem[];
}

export function HomeContent({ projects }: HomeContentProps) {
  const { locale } = useLanguage();
  const firstName = DATA.name ? DATA.name.split(" ")[0] : "Rafael";

  const copy =
    locale === "pt"
      ? {
          greeting: `Olá, eu sou ${firstName} 👋`,
          description: DATA.description,
          downloadCv: "Baixar Currículo",
          contactCta: "Entrar em Contato",
          aboutTitle: "Sobre",
          summary: DATA.summary,
          workTitle: "Experiência Profissional",
          educationTitle: "Educação",
          skillsTitle: "Habilidades",
          githubTitle: "Atividade no GitHub",
          viewCommits: "Ver commits",
          projectsBadge: "Meus Projetos",
          projectsTitle: "Confira meus trabalhos recentes",
          projectsSubtitle:
            "Trabalhei em diversos projetos, desde pequenas páginas web até aplicações completas. Aqui estão alguns dos meus favoritos.",
        }
      : {
          greeting: `Hi, I'm ${firstName} 👋`,
          description:
            "IT Technician focused on Web & Mobile Development (React, Next.js, React Native, TypeScript) and IT Support/Infrastructure. B.S. Information Systems senior.",
          downloadCv: "Download Resume",
          contactCta: "Get in Touch",
          aboutTitle: "About",
          summary:
            "I build modern **Web** and **Mobile** applications, combining software engineering in the TypeScript, React, Next.js, and React Native (Expo) ecosystem with a strong foundation in **IT Infrastructure, Networking, and Technical Support**. Throughout my journey, I worked in technical support at Polo UAB São Mateus, team coordination at the Municipal Government, network and Active Directory administration at IFES (where I also built Python/PowerShell automation and monitoring tools), and administrative operations at Plena Benefícios.",
          workTitle: "Work Experience",
          educationTitle: "Education",
          skillsTitle: "Skills",
          githubTitle: "GitHub Activity",
          viewCommits: "View commits",
          projectsBadge: "My Projects",
          projectsTitle: "Check out my latest work",
          projectsSubtitle:
            "I've worked on a variety of projects, from simple web pages to full-stack and mobile applications. Here are a few of my favorites.",
        };

  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1 flex-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={copy.greeting}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={copy.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Link
                    href="/curriculo.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-transform active:scale-95 hover:opacity-90 shadow-xs"
                  >
                    <FileText className="size-4" />
                    {copy.downloadCv}
                  </Link>
                  <Link
                    href={`mailto:${DATA.contact.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-border ring-2 ring-border/20 bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    <Mail className="size-4" />
                    {copy.contactCta}
                  </Link>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials || "RM"}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">{copy.aboutTitle}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{copy.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">{copy.workTitle}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">{copy.educationTitle}</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => {
              const hasHref = Boolean(education.href?.trim());
              const rowContent = (
                <>
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-card overflow-hidden object-contain flex-none"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        <span>{education.school}</span>
                        {hasHref && (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                            aria-hidden
                          />
                        )}
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                    <span>
                      {education.start} - {education.end}
                    </span>
                  </div>
                </>
              );

              return (
                <BlurFade
                  key={`${education.school}-${index}`}
                  delay={BLUR_FADE_DELAY * 8 + index * 0.05}
                >
                  {hasHref ? (
                    <Link
                      href={education.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-x-3 justify-between group"
                    >
                      {rowContent}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-x-3 justify-between">
                      {rowContent}
                    </div>
                  )}
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-5">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">{copy.skillsTitle}</h2>
          </BlurFade>
          <div className="flex flex-col gap-y-4">
            {DATA.skillsByCategory.map((categoryGroup, catId) => {
              const categoryTitle =
                locale === "en"
                  ? SKILL_CATEGORY_EN[categoryGroup.category] ||
                    categoryGroup.category
                  : categoryGroup.category;
              return (
                <BlurFade
                  key={categoryGroup.category}
                  delay={BLUR_FADE_DELAY * 10 + catId * 0.05}
                >
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {categoryTitle}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {categoryGroup.skills.map((skill) => {
                        const SkillIcon = getSkillIcon(skill);
                        return (
                          <div
                            key={skill}
                            className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-3.5 flex items-center gap-2"
                          >
                            <SkillIcon className="size-4 rounded-xs overflow-hidden object-contain shrink-0 text-muted-foreground" />
                            <span className="text-foreground text-sm font-medium">
                              {skill}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      <section id="github-activity">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold">{copy.githubTitle}</h2>
              <div className="flex items-center gap-3">
                <Link
                  href="/commits"
                  className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:underline underline-offset-4"
                >
                  {copy.viewCommits}
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <Link
                  href="https://github.com/rafaelmm16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:underline"
                >
                  @rafaelmm16
                </Link>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <GitHubCalendarBlock username="rafaelmm16" />
          </BlurFade>
        </div>
      </section>

      <section id="projects">
        <div className="flex min-h-0 flex-col gap-y-8 w-full">
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <div className="flex flex-col gap-y-4 items-center justify-center">
              <div className="flex items-center w-full">
                <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
                <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                  <span className="text-primary-foreground text-sm font-medium">
                    {copy.projectsBadge}
                  </span>
                </div>
                <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
              </div>
              <div className="flex flex-col gap-y-2 items-center justify-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
                  {copy.projectsTitle}
                </h2>
                <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
                  {copy.projectsSubtitle}
                </p>
              </div>
            </div>
          </BlurFade>
          <GitHubProjectsGrid
            initialProjects={projects}
            username="rafaelmm16"
            limit={10}
            blurFadeDelay={BLUR_FADE_DELAY}
          />
        </div>
      </section>

      <BlurFade delay={BLUR_FADE_DELAY * 14}>
        <CertificatesSection />
      </BlurFade>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
