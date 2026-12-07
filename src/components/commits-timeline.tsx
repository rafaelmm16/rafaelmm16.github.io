"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  FolderGit2,
  GitCommitHorizontal,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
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

function formatDayHeading(isoDate: string): string {
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate));
  return formatted;
}

function formatTime(isoDate: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

function formatSyncedAt(isoDate: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

export function CommitsTimeline({
  initialData,
  username = "rafaelmm16",
}: CommitsTimelineProps) {
  const [data, setData] = useState<CommitsData>(initialData);
  const [selectedRepo, setSelectedRepo] = useState<string>("all");
  const [query, setQuery] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  const repoCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const commit of data.commits) {
      counts.set(commit.repoName, (counts.get(commit.repoName) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [data.commits]);

  const filteredCommits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.commits.filter((commit) => {
      if (selectedRepo !== "all" && commit.repoName !== selectedRepo) {
        return false;
      }
      if (!q) return true;
      return (
        commit.title.toLowerCase().includes(q) ||
        commit.body.toLowerCase().includes(q) ||
        commit.repoName.toLowerCase().includes(q) ||
        commit.shortSha.toLowerCase().includes(q)
      );
    });
  }, [data.commits, selectedRepo, query]);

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
          label: formatDayHeading(commit.date),
          items: [commit],
        });
      }
    }

    return groups;
  }, [visibleCommits]);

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
            ? "Limite temporário da API do GitHub atingido. Tente novamente em instantes."
            : "Não foi possível atualizar agora. Exibindo dados da última sincronização."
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
        "Erro de conexão ao consultar o GitHub. Exibindo dados salvos no build."
      );
    } finally {
      setIsRefreshing(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="border border-border bg-card rounded-xl p-4 flex flex-col gap-1">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5">
            <GitCommitHorizontal className="size-3.5" />
            Commits públicos
          </span>
          <span className="text-2xl font-bold tracking-tight tabular-nums">
            {data.totalCount.toLocaleString("pt-BR")}
          </span>
        </div>
        <div className="border border-border bg-card rounded-xl p-4 flex flex-col gap-1">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5">
            <FolderGit2 className="size-3.5" />
            Repositórios ativos
          </span>
          <span className="text-2xl font-bold tracking-tight tabular-nums">
            {repoCounts.length}
          </span>
        </div>
        <div className="border border-border bg-card rounded-xl p-4 flex flex-col gap-1">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Clock className="size-3.5" />
            Sincronização diária
          </span>
          <span className="text-sm font-semibold tracking-tight tabular-nums pt-1">
            {formatSyncedAt(data.lastSyncedAt)}
          </span>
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
              placeholder="Buscar por mensagem, repositório ou SHA..."
              aria-label="Buscar commits"
              className="w-full h-9 rounded-xl border border-border bg-background pl-9 pr-8 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Limpar busca"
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
            {isRefreshing ? "Atualizando..." : "Atualizar agora"}
          </Button>
        </div>

        {refreshError && (
          <p className="text-xs text-amber-600 dark:text-amber-400">
            {refreshError}
          </p>
        )}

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
              Todos ({data.commits.length})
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
      </div>

      {/* Lista de commits agrupados por dia */}
      {groupedByDay.length === 0 ? (
        <div className="border border-border rounded-xl p-10 text-center text-sm text-muted-foreground">
          Nenhum commit encontrado com os filtros selecionados.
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
                              {formatTime(commit.date)}
                            </span>
                          </div>
                        </div>

                        <Link
                          href={commit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir commit ${commit.shortSha} no GitHub`}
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
            Carregar mais ({filteredCommits.length - visibleCount} restantes)
          </Button>
        </div>
      )}
    </div>
  );
}
