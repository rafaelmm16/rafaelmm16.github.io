/* eslint-disable @next/next/no-img-element */
"use client";

import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { openCommandMenu } from "@/components/command-menu";
import { GitHubCalendarBlock } from "@/components/github-calendar";
import { GitHubLanguagesBar } from "@/components/github-languages-bar";
import { GitHubProjectsGrid } from "@/components/github-projects-grid";
import { InteractiveTerminal } from "@/components/interactive-terminal";
import { useLanguage } from "@/components/language-provider";
import { RotatingRole } from "@/components/rotating-role";
import CertificatesSection from "@/components/section/certificates-section";
import ContactSection from "@/components/section/contact-section";
import FinanceOsSection from "@/components/section/finance-os-section";
import WorkSection from "@/components/section/work-section";
import { getSkillIcon } from "@/components/skill-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { FinanceOsRepoItem } from "@/data/finance-os";
import type { ProjectItem } from "@/data/github";
import { DATA } from "@/data/resume";
import { fireSubtleConfetti } from "@/lib/confetti";
import {
  ArrowUpRight,
  Code2,
  Command as CommandIcon,
  FileText,
  FolderGit2,
  GitCommitHorizontal,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";
import { toast } from "sonner";

const BLUR_FADE_DELAY = 0.04;

const SKILL_CATEGORY_EN: Record<string, string> = {
  "Front-end & Mobile": "Front-end & Mobile",
  "Back-end, Automação & Dados": "Back-end, Automation & Data",
  "Infraestrutura, Ferramentas & Competências":
    "Infrastructure, Tools & Soft Skills",
};

interface HomeContentProps {
  projects: ProjectItem[];
  financeOsRepos: FinanceOsRepoItem[];
}

export function HomeContent({ projects, financeOsRepos }: HomeContentProps) {
  const { locale } = useLanguage();
  const firstName = DATA.name ? DATA.name.split(" ")[0] : "Rafael";
  const totalSkills = DATA.skillsByCategory.reduce(
    (acc, group) => acc + group.skills.length,
    0
  );

  const copy =
    locale === "pt"
      ? {
          available: "Disponível para oportunidades",
          location: "São Mateus, ES",
          greetingPrefix: "Olá, eu sou ",
          focusPrefix: "Foco em",
          roles: [
            "Desenvolvimento Web (Next.js & React)",
            "Aplicativos Mobile (React Native & Expo)",
            "Automação, Redes & Infraestrutura de TI",
          ],
          description: DATA.description,
          downloadCv: "Baixar Currículo",
          contactCta: "Entrar em Contato",
          statProjects: "Projetos no GitHub",
          statSkills: "Tecnologias & Ferramentas",
          statCommits: "Histórico de Commits",
          statCommitsSub: "Ver linha do tempo",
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
          available: "Open to opportunities",
          location: "São Mateus, ES · Brazil",
          greetingPrefix: "Hi, I'm ",
          focusPrefix: "Focused on",
          roles: [
            "Web Development (Next.js & React)",
            "Mobile Apps (React Native & Expo)",
            "IT Automation, Networking & Support",
          ],
          description:
            "IT Technician focused on Web & Mobile Development (React, Next.js, React Native, TypeScript) and IT Support/Infrastructure. B.S. in Information Systems.",
          downloadCv: "Download Resume",
          contactCta: "Get in Touch",
          statProjects: "GitHub Projects",
          statSkills: "Technologies & Tools",
          statCommits: "Commit History",
          statCommitsSub: "Explore timeline",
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
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 0.5}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {copy.available}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
                <MapPin className="size-3" />
                {copy.location}
              </span>
              <button
                type="button"
                onClick={openCommandMenu}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-indigo-500/40 hover:text-foreground cursor-pointer"
              >
                <CommandIcon className="size-3" />
                <span>{locale === "pt" ? "Comandos" : "Commands"}</span>
                <kbd className="rounded bg-muted px-1 font-mono text-[10px] text-foreground/80">
                  Ctrl+K
                </kbd>
              </button>
            </div>
          </BlurFade>

          <div className="gap-4 gap-y-6 flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="gap-2.5 flex flex-col order-2 md:order-1 flex-1">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl lg:text-5xl">
                  {copy.greetingPrefix}
                  <span className="bg-linear-to-r from-sky-600 via-indigo-600 to-emerald-600 dark:from-sky-400 dark:via-indigo-400 dark:to-emerald-400 bg-clip-text text-transparent animate-gradient-text">
                    {firstName}
                  </span>{" "}
                  <span className="inline-block hover:rotate-12 transition-transform duration-200">
                    👋
                  </span>
                </h1>
              </BlurFade>
              <BlurFade delay={BLUR_FADE_DELAY * 1.4}>
                <div className="flex flex-wrap items-center gap-1.5 text-sm sm:text-base text-muted-foreground">
                  <Sparkles className="size-3.5 text-indigo-500 dark:text-indigo-400 shrink-0" />
                  <span>{copy.focusPrefix}</span>
                  <RotatingRole roles={copy.roles} />
                </div>
              </BlurFade>
              <BlurFadeText
                className="text-muted-foreground max-w-150 text-sm sm:text-base leading-relaxed"
                delay={BLUR_FADE_DELAY * 1.8}
                text={copy.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2.2}>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link
                    href="/curriculo.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      fireSubtleConfetti();
                      toast.success(
                        locale === "pt"
                          ? "Abrindo currículo em PDF..."
                          : "Opening resume PDF..."
                      );
                    }}
                    className="group inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 shadow-xs"
                  >
                    <FileText className="size-4 transition-transform group-hover:scale-110" />
                    {copy.downloadCv}
                  </Link>
                  <Link
                    href={`mailto:${DATA.contact.email}`}
                    className="group inline-flex items-center gap-2 rounded-xl border border-border bg-card/80 backdrop-blur-xs px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted/80 hover:border-foreground/20 active:scale-95"
                  >
                    <Mail className="size-4 transition-transform group-hover:scale-110" />
                    {copy.contactCta}
                  </Link>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <div className="relative group">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-full bg-linear-to-tr from-sky-500 via-indigo-500 to-emerald-500 opacity-35 blur-md transition-opacity duration-500 group-hover:opacity-65"
                />
                <Avatar className="relative size-24 md:size-32 border-2 border-background rounded-full shadow-lg ring-2 ring-border/60 transition-transform duration-300 group-hover:scale-[1.03]">
                  <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                  <AvatarFallback>{DATA.initials || "RM"}</AvatarFallback>
                </Avatar>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={BLUR_FADE_DELAY * 2.6}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              <a
                href="#projects"
                className="group flex items-center gap-3 rounded-xl border border-border/80 bg-card/60 backdrop-blur-xs p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-card hover:shadow-sm"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 shrink-0 transition-transform duration-200 group-hover:scale-110">
                  <FolderGit2 className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-base font-bold tabular-nums leading-tight">
                    {projects.length}+
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {copy.statProjects}
                  </div>
                </div>
              </a>

              <a
                href="#skills"
                className="group flex items-center gap-3 rounded-xl border border-border/80 bg-card/60 backdrop-blur-xs p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-card hover:shadow-sm"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 transition-transform duration-200 group-hover:scale-110">
                  <Code2 className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-base font-bold tabular-nums leading-tight">
                    {totalSkills}+
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {copy.statSkills}
                  </div>
                </div>
              </a>

              <Link
                href="/commits"
                className="group flex items-center gap-3 rounded-xl border border-border/80 bg-card/60 backdrop-blur-xs p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-card hover:shadow-sm"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 transition-transform duration-200 group-hover:scale-110">
                  <GitCommitHorizontal className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold leading-tight flex items-center gap-1">
                    <span className="truncate">{copy.statCommits}</span>
                    <ArrowUpRight className="size-3 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {copy.statCommitsSub}
                  </div>
                </div>
              </Link>
            </div>
          </BlurFade>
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

      <section id="terminal">
        <BlurFade delay={BLUR_FADE_DELAY * 4.5}>
          <InteractiveTerminal projectCount={projects.length} />
        </BlurFade>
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
          <div className="relative pl-6 sm:pl-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-2 top-3 bottom-3 w-px -translate-x-1/2 bg-linear-to-b from-sky-500/50 via-border to-transparent"
            />
            <div className="flex flex-col gap-4">
              {DATA.education.map((education, index) => {
                const hasHref = Boolean(education.href?.trim());
                const isFirst = index === 0;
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
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -left-4 sm:-left-5 top-6 z-10 size-2.5 -translate-x-1/2 rounded-full ring-4 ring-background ${
                        isFirst ? "bg-sky-500" : "bg-muted-foreground/40"
                      }`}
                    />
                    {hasHref ? (
                      <Link
                        href={education.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-x-3 justify-between group rounded-xl p-2.5 -mx-2.5 transition-colors hover:bg-muted/50"
                      >
                        {rowContent}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-x-3 justify-between rounded-xl p-2.5 -mx-2.5 transition-colors hover:bg-muted/40">
                        {rowContent}
                      </div>
                    )}
                  </BlurFade>
                );
              })}
            </div>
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
                            className="group border bg-card/70 border-border/80 ring-1 ring-border/20 rounded-xl h-8.5 w-fit px-3.5 flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-card hover:shadow-xs"
                          >
                            <SkillIcon className="size-4 rounded-xs overflow-hidden object-contain shrink-0 text-muted-foreground transition-transform duration-200 group-hover:scale-110 group-hover:text-foreground" />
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
          <BlurFade delay={BLUR_FADE_DELAY * 11.5}>
            <GitHubLanguagesBar projects={projects} />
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

      <FinanceOsSection
        initialRepos={financeOsRepos}
        blurFadeDelay={BLUR_FADE_DELAY}
      />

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
