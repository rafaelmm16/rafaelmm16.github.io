/* eslint-disable @next/next/no-img-element */
"use client";

import { type MouseEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Download,
  ExternalLink,
  FolderGit2,
  Globe,
  type LucideIcon,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import { Icons } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import {
  FINANCE_OS_ORG,
  type FinanceOsRepoItem,
  type FinanceOsRepoKind,
  mapFinanceOsRepos,
} from "@/data/finance-os";
import type { GitHubRepo } from "@/data/github";

interface FinanceOsSectionProps {
  initialRepos: FinanceOsRepoItem[];
  blurFadeDelay?: number;
}

const CACHE_TTL_MS = 2 * 60 * 1000;
const CACHE_KEY = "gh_org_finance_sos_repos_v1";

const REPO_ICONS: Record<FinanceOsRepoKind, LucideIcon> = {
  app: Wallet,
  landing: Sparkles,
  releases: Smartphone,
  docs: BookOpen,
  status: Activity,
  profile: ShieldCheck,
  other: FolderGit2,
};

function handleSpotlightMove(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
}

export default function FinanceOsSection({
  initialRepos,
  blurFadeDelay = 0.04,
}: FinanceOsSectionProps) {
  const { locale } = useLanguage();
  const [repos, setRepos] = useState<FinanceOsRepoItem[]>(initialRepos);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function syncOrgRepos() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            timestamp: number;
            items: FinanceOsRepoItem[];
          };
          if (
            Date.now() - cached.timestamp < CACHE_TTL_MS &&
            Array.isArray(cached.items) &&
            cached.items.length > 0
          ) {
            setRepos(cached.items);
            return;
          }
        }
      } catch {
        // Ignora erros de acesso ao sessionStorage
      }

      try {
        const res = await fetch(
          `https://api.github.com/orgs/${FINANCE_OS_ORG.login}/repos?sort=pushed&per_page=100`,
          {
            headers: {
              Accept: "application/vnd.github.v3+json",
            },
            signal: controller.signal,
          }
        );

        if (!res.ok) return;

        const data: GitHubRepo[] = await res.json();
        const freshRepos = mapFinanceOsRepos(data);

        if (freshRepos.length > 0) {
          setRepos(freshRepos);
          try {
            sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({
                timestamp: Date.now(),
                items: freshRepos,
              })
            );
          } catch {
            // Ignora erro de quota/storage
          }
        }
      } catch {
        // Mantém silenciosamente os dados do build estático em caso de falha
      }
    }

    syncOrgRepos();

    return () => controller.abort();
  }, []);

  const copy =
    locale === "pt"
      ? {
          badge: "Ecossistema em Destaque",
          title: "Finance OS",
          subtitle:
            "Plataforma full-stack de controle financeiro pessoal (Web, PWA e App Android) mantida na organização Finance-SOS, com ecossistema completo de aplicação, landing page, documentação, releases e monitoramento.",
          orgTag: "Organização GitHub",
          platforms: "Web · PWA · Android",
          assistant: "Assistente 100% Local",
          security: "Segurança & LGPD",
          openApp: "Acessar App",
          livePreview: "Landing Page",
          downloadApk: "Baixar APK",
          viewOrg: "Organização no GitHub",
          reposHeading: "Repositórios da Organização",
          reposCount: (n: number) =>
            `${n} ${n === 1 ? "repositório público" : "repositórios públicos"}`,
          codeLabel: "Código",
        }
      : {
          badge: "Featured Ecosystem",
          title: "Finance OS",
          subtitle:
            "Full-stack personal finance platform (Web, PWA & native Android app) maintained under the Finance-SOS GitHub organization — spanning the main app, landing page, documentation, APK releases, and 24/7 uptime monitoring.",
          orgTag: "GitHub Organization",
          platforms: "Web · PWA · Android",
          assistant: "100% Local Assistant",
          security: "Security & LGPD",
          openApp: "Open App",
          livePreview: "Landing Page",
          downloadApk: "Download APK",
          viewOrg: "GitHub Organization",
          reposHeading: "Organization Repositories",
          reposCount: (n: number) =>
            `${n} ${n === 1 ? "public repository" : "public repositories"}`,
          codeLabel: "Code",
        };

  return (
    <section id="finance-os">
      <div className="flex min-h-0 flex-col gap-y-6 w-full">
        <BlurFade delay={blurFadeDelay * 12}>
          <div className="flex flex-col gap-y-4 items-center justify-center">
            <div className="flex items-center w-full">
              <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
              <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                <span className="text-primary-foreground text-sm font-medium">
                  {copy.badge}
                </span>
              </div>
              <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
            </div>
            <div className="flex flex-col gap-y-2 items-center justify-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
                {copy.title}
              </h2>
              <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
                {copy.subtitle}
              </p>
            </div>
          </div>
        </BlurFade>

        {/* Card principal da organização Finance-SOS */}
        <BlurFade delay={blurFadeDelay * 13}>
          <div
            onMouseMove={handleSpotlightMove}
            className="spotlight-card relative overflow-hidden rounded-2xl border border-teal-500/30 bg-card/85 backdrop-blur-xs p-5 sm:p-6 shadow-xs transition-all duration-300 hover:border-teal-500/50 hover:shadow-md hover:shadow-teal-500/5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-linear-to-br from-teal-500/15 via-cyan-500/10 to-emerald-500/5 blur-3xl"
            />
            <div className="relative z-10 flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  {!avatarError ? (
                    <img
                      src={FINANCE_OS_ORG.avatarUrl}
                      alt={FINANCE_OS_ORG.name}
                      onError={() => setAvatarError(true)}
                      className="size-12 sm:size-14 rounded-xl border border-teal-500/30 bg-background object-cover shadow-xs shrink-0"
                    />
                  ) : (
                    <div className="size-12 sm:size-14 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                      <Wallet className="size-6" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                        {FINANCE_OS_ORG.name}
                      </h3>
                      <span className="inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-700 dark:text-teal-300">
                        @{FINANCE_OS_ORG.login}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {copy.orgTag} · osfinance.com.br
                    </p>
                  </div>
                </div>

                <Link
                  href={FINANCE_OS_ORG.orgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background/80 px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-teal-500/40 hover:bg-muted/70 shrink-0"
                >
                  <Icons.github className="size-3.5" />
                  {copy.viewOrg}
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </Link>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                  <Smartphone className="size-3" />
                  {copy.platforms}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                  <Sparkles className="size-3" />
                  {copy.assistant}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="size-3" />
                  {copy.security}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={FINANCE_OS_ORG.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 shadow-xs"
                >
                  <Globe className="size-3.5" />
                  {copy.openApp}
                  <ExternalLink className="size-3 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href={FINANCE_OS_ORG.lpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/80 px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted/80 hover:border-foreground/20"
                >
                  <Sparkles className="size-3.5 text-teal-600 dark:text-teal-400" />
                  {copy.livePreview}
                </Link>
                <Link
                  href={FINANCE_OS_ORG.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/80 px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted/80 hover:border-foreground/20"
                >
                  <Download className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  {copy.downloadApk}
                </Link>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1 border-t border-border/60">
                {FINANCE_OS_ORG.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="text-[11px] font-medium border-border/80 bg-background/50 h-6 px-2"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </BlurFade>

        {/* Grade de repositórios da organização */}
        <div className="flex flex-col gap-3">
          <BlurFade delay={blurFadeDelay * 13.5}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <FolderGit2 className="size-4 text-teal-600 dark:text-teal-400" />
                {copy.reposHeading}
              </h3>
              <span className="text-xs text-muted-foreground tabular-nums">
                {copy.reposCount(repos.length)}
              </span>
            </div>
          </BlurFade>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 auto-rows-fr w-full">
            {repos.map((repo, index) => {
              const RepoIcon = REPO_ICONS[repo.kind] ?? FolderGit2;
              const description =
                locale === "pt" ? repo.descriptionPt : repo.descriptionEn;
              const homepageLabel =
                locale === "pt" ? repo.homepageLabelPt : repo.homepageLabelEn;
              const primaryHref = repo.homepage || repo.htmlUrl;

              return (
                <BlurFade
                  key={repo.name}
                  delay={blurFadeDelay * 14 + index * 0.04}
                  className="h-full"
                >
                  <div
                    onMouseMove={handleSpotlightMove}
                    className="group spotlight-card relative flex flex-col h-full rounded-xl border border-border/80 bg-card/85 backdrop-blur-xs p-4 sm:p-5 gap-3 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-500/5"
                  >
                    <div className="relative z-10 flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110">
                          <RepoIcon className="size-4" />
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={primaryHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-sm leading-snug hover:underline underline-offset-4 block truncate"
                          >
                            {repo.displayName}
                          </Link>
                          <div className="flex items-center gap-2 text-[11px] text-muted-foreground tabular-nums mt-0.5">
                            <span className="font-mono truncate">
                              {repo.name}
                            </span>
                            <span>·</span>
                            <time className="shrink-0">{repo.dates}</time>
                            {repo.stars > 0 && (
                              <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-medium shrink-0">
                                <Star className="size-3 fill-current" />
                                {repo.stars}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <Link
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={repo.displayName}
                        className="text-muted-foreground hover:text-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      >
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </div>

                    <p className="relative z-10 text-xs text-muted-foreground leading-relaxed flex-1">
                      {description}
                    </p>

                    <div className="relative z-10 flex flex-col gap-2.5 mt-auto pt-1">
                      <div className="flex flex-wrap gap-1">
                        {repo.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="text-[11px] font-medium border-border h-5.5 px-2"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/60">
                        {repo.homepage && repo.homepage !== repo.htmlUrl && (
                          <Link
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Badge
                              variant="default"
                              className="flex items-center gap-1 text-[11px] bg-primary text-primary-foreground hover:bg-primary/90"
                            >
                              <Globe className="size-3" />
                              {homepageLabel}
                            </Badge>
                          </Link>
                        )}
                        <Link
                          href={repo.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Badge
                            variant="secondary"
                            className="flex items-center gap-1 text-[11px] hover:bg-muted"
                          >
                            <Icons.github className="size-3" />
                            {copy.codeLabel}
                          </Badge>
                        </Link>
                      </div>
                    </div>
                  </div>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
