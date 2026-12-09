"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Clock,
  ExternalLink,
  FolderGit2,
  GitCommitHorizontal,
  RefreshCw,
  Search,
  Tag,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CommitItem,
  CommitsData,
  parseSearchCommitsResponse,
} from "@/data/commits";
import { cn } from "@/lib/utils";

interface CommitsTimelineProps {
  initialData: CommitsData;
  username?: string;
}

const TIME_ZONE = "America/Sao_Paulo";
const PAGE_SIZE = 25;
const CHART_DAYS = 14;
const BLUR_FADE_DELAY = 0.04;
const CACHE_TTL_MS = 5 * 60 * 1000;

const COMMIT_TYPE_STYLES: Record<string, string> = {
  feat: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  fix: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  refactor: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
  docs: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  style:
    "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  perf: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  ci: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
  chore: "bg-muted text-muted-foreground border-border",
  test: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  build: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
};

function parseConventionalTitle(title: string): {
  type?: string;
  scope?: string;
  subject: string;
} {
  const match = title.match(
    /^(feat|fix|refactor|docs|style|perf|ci|chore|test|build)(\(([^)]+)\))?!?:\s*(.+)$/i
  );
  if (!match) return { subject: title };
  return {
    type: match[1].toLowerCase(),
    scope: match[3],
    subject: match[4],
  };
}

function getDayKey(isoDate: string): string {
  const date = new Date(isoDate);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const year = parts.find((p) => p.type === "year")?.value ?? "0000";
  const month = parts.find((p) => p.type === "month")?.value ?? "00";
  const day = parts.find((p) => p.type === "day")?.value ?? "00";
  return `${year}-${month}-${day}`;
}

function formatDayHeading(isoDate: string, locale: "pt" | "en"): string {
  return new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate));
}

function formatShortDay(isoDate: string, locale: "pt" | "en"): string {
  return new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "2-digit",
  }).format(new Date(isoDate));
}

function formatTime(isoDate: string, locale: "pt" | "en"): string {
  return new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(isoDate));
}

function formatSyncedAt(isoDate: string, locale: "pt" | "en"): string {
  return new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(isoDate));
}

export function CommitsTimeline({
  initialData,
  username = "rafaelmm16",
}: CommitsTimelineProps) {
  const { locale } = useLanguage();
  const [data, setData] = useState<CommitsData>(initialData);
  const [selectedRepo, setSelectedRepo] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [query, setQuery] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const cacheKey = `gh_commits_${username}`;

    async function syncCommits() {
      try {
        const cachedRaw = sessionStorage.getItem(cacheKey);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            timestamp: number;
            payload: CommitsData;
          };
          if (
            Date.now() - cached.timestamp < CACHE_TTL_MS &&
            cached.payload?.commits?.length > 0
          ) {
            setData(cached.payload);
            return;
          }
        }
      } catch {
        // Ignora erro de acesso ao sessionStorage
      }

      try {
        const res = await fetch(
          `https://api.github.com/search/commits?q=author:${encodeURIComponent(username)}&sort=author-date&order=desc&per_page=100`,
          {
            headers: {
              Accept: "application/vnd.github+json",
            },
            signal: controller.signal,
          }
        );

        if (!res.ok) return;

        const json = await res.json();
        const fresh = parseSearchCommitsResponse(json);
        if (fresh.commits.length > 0) {
          setData(fresh);
          try {
            sessionStorage.setItem(
              cacheKey,
              JSON.stringify({
                timestamp: Date.now(),
                payload: fresh,
              })
            );
          } catch {
            // Ignora erro de quota/storage
          }
        }
      } catch {
        // Mantém silenciosamente os dados do build estático em caso de falha ou abort
      }
    }

    syncCommits();

    return () => controller.abort();
  }, [username]);

  const repoCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const commit of data.commits) {
      counts.set(commit.repoName, (counts.get(commit.repoName) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [data.commits]);

  const typeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const commit of data.commits) {
      const parsed = parseConventionalTitle(commit.title);
      if (parsed.type) {
        counts.set(parsed.type, (counts.get(parsed.type) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [data.commits]);

  const activityChart = useMemo(() => {
    const countsByDay = new Map<string, number>();
    for (const commit of data.commits) {
      const key = getDayKey(commit.date);
      countsByDay.set(key, (countsByDay.get(key) || 0) + 1);
    }

    const anchorMs = new Date(data.lastSyncedAt).getTime();
    const days: { key: string; shortLabel: string; count: number }[] = [];

    for (let i = CHART_DAYS - 1; i >= 0; i--) {
      const dayIso = new Date(anchorMs - i * 24 * 60 * 60 * 1000).toISOString();
      const key = getDayKey(dayIso);
      days.push({
        key,
        shortLabel: formatShortDay(dayIso, locale),
        count: countsByDay.get(key) || 0,
      });
    }

    const maxCount = Math.max(1, ...days.map((d) => d.count));
    const total14d = days.reduce((sum, d) => sum + d.count, 0);

    return { days, maxCount, total14d };
  }, [data.commits, data.lastSyncedAt, locale]);

  const filteredCommits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.commits.filter((commit) => {
      if (selectedRepo !== "all" && commit.repoName !== selectedRepo) {
        return false;
      }
      if (selectedType !== "all") {
        const parsed = parseConventionalTitle(commit.title);
        if (parsed.type !== selectedType) return false;
      }
      if (!q) return true;
      return (
        commit.title.toLowerCase().includes(q) ||
        commit.body.toLowerCase().includes(q) ||
        commit.repoName.toLowerCase().includes(q) ||
        commit.shortSha.toLowerCase().includes(q)
      );
    });
  }, [data.commits, selectedRepo, selectedType, query]);

  const visibleCommits = useMemo(
    () => filteredCommits.slice(0, visibleCount),
    [filteredCommits, visibleCount]
  );

  const groupedByDay = useMemo(() => {
    const groups: { dayKey: string; label: string; items: CommitItem[] }[] = [];
    const map = new Map<string, number>();

    for (const commit of visibleCommits) {
      const dayKey = getDayKey(commit.date);
      const existingIdx = map.get(dayKey);
      if (existingIdx !== undefined) {
        groups[existingIdx].items.push(commit);
      } else {
        map.set(dayKey, groups.length);
        groups.push({
          dayKey,
          label: formatDayHeading(commit.date, locale),
          items: [commit],
        });
      }
    }

    return groups;
  }, [visibleCommits, locale]);

  async function handleRefresh() {
    setIsRefreshing(true);
    setRefreshError(null);
    try {
      const res = await fetch(
        `https://api.github.com/search/commits?q=author:${encodeURIComponent(username)}&sort=author-date&order=desc&per_page=100`,
        {
          headers: {
            Accept: "application/vnd.github+json",
          },
        }
      );

      if (!res.ok) {
        setRefreshError(
          res.status === 403
            ? locale === "pt"
              ? "Limite temporário da API do GitHub atingido. Tente novamente em instantes."
              : "GitHub API rate limit reached temporarily. Please try again shortly."
            : locale === "pt"
              ? "Não foi possível atualizar agora. Exibindo dados da última sincronização."
              : "Could not refresh right now. Showing data from the last sync."
        );
        return;
      }

      const json = await res.json();
      const fresh = parseSearchCommitsResponse(json);
      if (fresh.commits.length > 0) {
        setData(fresh);
      }
    } catch {
      setRefreshError(
        locale === "pt"
          ? "Erro de conexão ao consultar o GitHub. Exibindo dados salvos no build."
          : "Network error querying GitHub. Showing build snapshot data."
      );
    } finally {
      setIsRefreshing(false);
    }
  }

  return (
    <main className="min-h-dvh flex flex-col gap-10 relative">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            {locale === "pt" ? "Voltar ao portfólio" : "Back to portfolio"}
          </Link>
          <Link
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            @{username}
            <ExternalLink className="size-3" />
          </Link>
        </div>
      </BlurFade>

      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-primary-foreground text-sm font-medium">
                {locale === "pt" ? "Atividade no GitHub" : "GitHub Activity"}
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-2 items-center justify-center text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              {locale === "pt" ? "Histórico de Commits" : "Commit History"}
            </h1>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed text-balance max-w-xl">
              {locale === "pt"
                ? "Registro dos commits mais recentes nos meus repositórios públicos, sincronizado automaticamente todos os dias via GitHub Actions."
                : "Recent commits across my public repositories, automatically synced daily via GitHub Actions."}
            </p>
          </div>
        </div>
      </BlurFade>

      <BlurFade delay={BLUR_FADE_DELAY * 3}>
        <div className="flex flex-col gap-6">
          {/* Estatísticas */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="border border-border bg-card rounded-xl p-4 flex flex-col gap-1">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <GitCommitHorizontal className="size-3.5" />
                {locale === "pt" ? "Commits públicos" : "Public commits"}
              </span>
              <span className="text-2xl font-bold tracking-tight tabular-nums">
                {data.totalCount.toLocaleString(
                  locale === "pt" ? "pt-BR" : "en-US"
                )}
              </span>
            </div>
            <div className="border border-border bg-card rounded-xl p-4 flex flex-col gap-1">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <FolderGit2 className="size-3.5" />
                {locale === "pt" ? "Repositórios ativos" : "Active repositories"}
              </span>
              <span className="text-2xl font-bold tracking-tight tabular-nums">
                {repoCounts.length}
              </span>
            </div>
            <div className="border border-border bg-card rounded-xl p-4 flex flex-col gap-1">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Clock className="size-3.5" />
                {locale === "pt" ? "Sincronização diária" : "Daily sync"}
              </span>
              <span className="text-sm font-semibold tracking-tight tabular-nums pt-1">
                {formatSyncedAt(data.lastSyncedAt, locale)}
              </span>
            </div>
          </div>

          {/* Mini gráfico de atividade (14 dias) */}
          <div className="border border-border bg-card rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <BarChart3 className="size-3.5 text-muted-foreground" />
                {locale === "pt"
                  ? "Ritmo nos últimos 14 dias"
                  : "Activity over the last 14 days"}
              </span>
              <span className="tabular-nums">
                {activityChart.total14d}{" "}
                {activityChart.total14d === 1 ? "commit" : "commits"}
              </span>
            </div>
            <div className="grid grid-cols-14 gap-1.5 items-end h-20 pt-2">
              {activityChart.days.map((day) => {
                const heightPercent =
                  day.count > 0
                    ? Math.max(16, Math.round((day.count / activityChart.maxCount) * 100))
                    : 6;
                return (
                  <div
                    key={day.key}
                    title={`${day.shortLabel}: ${day.count} ${day.count === 1 ? "commit" : "commits"}`}
                    className="flex flex-col items-center justify-end h-full gap-1 group"
                  >
                    <div className="w-full flex-1 flex items-end">
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className={cn(
                          "w-full rounded-sm transition-all duration-200",
                          day.count > 0
                            ? "bg-primary/80 group-hover:bg-primary"
                            : "bg-muted"
                        )}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground tabular-nums">
              <span>{activityChart.days[0]?.shortLabel}</span>
              <span>
                {activityChart.days[Math.floor(CHART_DAYS / 2)]?.shortLabel}
              </span>
              <span>{activityChart.days[CHART_DAYS - 1]?.shortLabel}</span>
            </div>
          </div>

          {/* Busca, filtros e botão de atualização */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder={
                    locale === "pt"
                      ? "Buscar por mensagem, repositório ou SHA..."
                      : "Search by message, repository, or SHA..."
                  }
                  aria-label={
                    locale === "pt" ? "Buscar commits" : "Search commits"
                  }
                  className="w-full h-9 rounded-xl border border-border bg-background pl-9 pr-8 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={
                      locale === "pt" ? "Limpar busca" : "Clear search"
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="h-9 rounded-xl gap-2 cursor-pointer shrink-0"
              >
                <RefreshCw
                  className={cn("size-3.5", isRefreshing && "animate-spin")}
                />
                {isRefreshing
                  ? locale === "pt"
                    ? "Atualizando..."
                    : "Refreshing..."
                  : locale === "pt"
                    ? "Atualizar agora"
                    : "Refresh now"}
              </Button>
            </div>

            {refreshError && (
              <p className="text-xs text-amber-600 dark:text-amber-400">
                {refreshError}
              </p>
            )}

            {/* Filtro por repositório */}
            {repoCounts.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRepo("all");
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={cn(
                    "text-xs font-medium px-3 py-1 rounded-xl border transition-colors cursor-pointer",
                    selectedRepo === "all"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-muted"
                  )}
                >
                  {locale === "pt" ? "Todos" : "All"} ({data.commits.length})
                </button>
                {repoCounts.map(([repo, count]) => (
                  <button
                    key={repo}
                    type="button"
                    onClick={() => {
                      setSelectedRepo(repo);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={cn(
                      "text-xs font-medium px-3 py-1 rounded-xl border transition-colors cursor-pointer",
                      selectedRepo === repo
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-muted"
                    )}
                  >
                    {repo} ({count})
                  </button>
                ))}
              </div>
            )}

            {/* Filtro por tipo de commit */}
            {typeCounts.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1 mr-1">
                  <Tag className="size-3" />
                  {locale === "pt" ? "Tipo:" : "Type:"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedType("all");
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={cn(
                    "text-[11px] font-mono px-2 py-0.5 rounded-lg border transition-colors cursor-pointer",
                    selectedType === "all"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  )}
                >
                  {locale === "pt" ? "todos" : "all"}
                </button>
                {typeCounts.map(([type, count]) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setSelectedType(type);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={cn(
                      "text-[11px] font-mono uppercase px-2 py-0.5 rounded-lg border transition-colors cursor-pointer",
                      selectedType === type
                        ? "bg-primary text-primary-foreground border-primary"
                        : COMMIT_TYPE_STYLES[type] ||
                            "bg-background text-muted-foreground border-border hover:text-foreground"
                    )}
                  >
                    {type} ({count})
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Lista de commits agrupados por dia */}
          {groupedByDay.length === 0 ? (
            <div className="border border-border rounded-xl p-10 text-center text-sm text-muted-foreground">
              {locale === "pt"
                ? "Nenhum commit encontrado com os filtros selecionados."
                : "No commits found matching the selected filters."}
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {groupedByDay.map((group) => (
                <div key={group.dayKey} className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Calendar className="size-3.5" />
                    <span>{group.label}</span>
                    <div className="flex-1 h-px bg-border/70 ml-2" />
                    <span className="tabular-nums font-normal">
                      {group.items.length}{" "}
                      {group.items.length === 1 ? "commit" : "commits"}
                    </span>
                  </div>

                  <div className="relative pl-5 border-l border-border flex flex-col gap-3">
                    {group.items.map((commit) => {
                      const parsed = parseConventionalTitle(commit.title);
                      const badgeStyle = parsed.type
                        ? COMMIT_TYPE_STYLES[parsed.type] ||
                          COMMIT_TYPE_STYLES.chore
                        : null;

                      return (
                        <div
                          key={commit.sha}
                          className="relative border border-border bg-card rounded-xl p-4 hover:ring-2 hover:ring-muted transition-all duration-200 group"
                        >
                          <span className="absolute -left-[25px] top-5 size-2.5 rounded-full bg-background border-2 border-primary" />

                          <div className="flex items-start justify-between gap-3">
                            <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {parsed.type && badgeStyle && (
                                  <span
                                    className={cn(
                                      "text-[10px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded-md border",
                                      badgeStyle
                                    )}
                                  >
                                    {parsed.type}
                                    {parsed.scope ? `(${parsed.scope})` : ""}
                                  </span>
                                )}
                                <Link
                                  href={commit.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-medium text-sm text-foreground hover:underline underline-offset-4 leading-snug wrap-break-word"
                                >
                                  {parsed.subject}
                                </Link>
                              </div>

                              {commit.body && (
                                <p className="text-xs text-muted-foreground line-clamp-2 whitespace-pre-line leading-relaxed">
                                  {commit.body}
                                </p>
                              )}

                              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground">
                                <Link
                                  href={commit.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                                >
                                  <Badge
                                    variant="outline"
                                    className="text-[11px] font-medium h-5 px-2 gap-1"
                                  >
                                    <FolderGit2 className="size-3" />
                                    {commit.repoName}
                                  </Badge>
                                </Link>
                                <Link
                                  href={commit.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-mono text-[11px] bg-muted px-1.5 py-0.5 rounded-md hover:text-foreground transition-colors"
                                >
                                  {commit.shortSha}
                                </Link>
                                <span className="tabular-nums text-[11px]">
                                  {formatTime(commit.date, locale)}
                                </span>
                              </div>
                            </div>

                            <Link
                              href={commit.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={
                                locale === "pt"
                                  ? `Abrir commit ${commit.shortSha} no GitHub`
                                  : `Open commit ${commit.shortSha} on GitHub`
                              }
                              className="text-muted-foreground hover:text-foreground transition-colors shrink-0 mt-0.5"
                            >
                              <ArrowUpRight className="size-4" />
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Paginação */}
          {visibleCount < filteredCommits.length && (
            <div className="flex justify-center pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-xl cursor-pointer"
              >
                {locale === "pt"
                  ? `Carregar mais (${filteredCommits.length - visibleCount} restantes)`
                  : `Load more (${filteredCommits.length - visibleCount} remaining)`}
              </Button>
            </div>
          )}
        </div>
      </BlurFade>
    </main>
  );
}
