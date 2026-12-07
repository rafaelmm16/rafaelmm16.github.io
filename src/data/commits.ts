export interface CommitItem {
  sha: string;
  shortSha: string;
  title: string;
  body: string;
  date: string;
  url: string;
  repoName: string;
  repoFullName: string;
  repoUrl: string;
  authorName: string;
  authorAvatar?: string;
}

export interface CommitsData {
  commits: CommitItem[];
  totalCount: number;
  repos: string[];
  lastSyncedAt: string;
}

interface GitHubSearchCommitItem {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: {
      name: string;
      date: string;
    };
  };
  author?: {
    avatar_url?: string;
  } | null;
  repository: {
    name: string;
    full_name: string;
    html_url: string;
  };
}

interface GitHubSearchCommitsResponse {
  total_count: number;
  items: GitHubSearchCommitItem[];
}

interface GitHubPushEvent {
  type: string;
  created_at: string;
  repo: {
    name: string;
  };
  actor?: {
    display_login?: string;
    avatar_url?: string;
  };
  payload?: {
    commits?: {
      sha: string;
      message: string;
      author?: {
        name?: string;
      };
    }[];
  };
}

export function parseSearchCommitsResponse(
  data: GitHubSearchCommitsResponse
): CommitsData {
  const commits: CommitItem[] = (data.items || []).map((item) => {
    const lines = (item.commit?.message || "").split("\n");
    const title = lines[0]?.trim() || "Sem mensagem";
    const body = lines.slice(1).join("\n").trim();

    return {
      sha: item.sha,
      shortSha: item.sha.slice(0, 7),
      title,
      body,
      date: item.commit?.author?.date || new Date().toISOString(),
      url: item.html_url,
      repoName: item.repository?.name || "repositorio",
      repoFullName: item.repository?.full_name || "",
      repoUrl: item.repository?.html_url || "https://github.com/rafaelmm16",
      authorName: item.commit?.author?.name || "Rafael Merlo",
      authorAvatar: item.author?.avatar_url,
    };
  });

  const repos = Array.from(new Set(commits.map((c) => c.repoName)));

  return {
    commits,
    totalCount: data.total_count ?? commits.length,
    repos,
    lastSyncedAt: new Date().toISOString(),
  };
}

function getGithubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "rafaelmm16-portfolio",
  };

  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

async function getFallbackCommitsFromEvents(
  username: string,
  headers: Record<string, string>
): Promise<CommitsData> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/events/public?per_page=100`,
      { headers }
    );

    if (!res.ok) {
      return {
        commits: [],
        totalCount: 0,
        repos: [],
        lastSyncedAt: new Date().toISOString(),
      };
    }

    const events: GitHubPushEvent[] = await res.json();
    const seen = new Set<string>();
    const commits: CommitItem[] = [];

    for (const event of events) {
      if (event.type !== "PushEvent" || !event.payload?.commits) continue;
      const repoFullName = event.repo?.name || "";
      const repoName = repoFullName.split("/").pop() || repoFullName;
      const repoUrl = `https://github.com/${repoFullName}`;

      for (const c of [...event.payload.commits].reverse()) {
        if (!c.sha || seen.has(c.sha)) continue;
        seen.add(c.sha);

        const lines = (c.message || "").split("\n");
        commits.push({
          sha: c.sha,
          shortSha: c.sha.slice(0, 7),
          title: lines[0]?.trim() || "Sem mensagem",
          body: lines.slice(1).join("\n").trim(),
          date: event.created_at,
          url: `${repoUrl}/commit/${c.sha}`,
          repoName,
          repoFullName,
          repoUrl,
          authorName: c.author?.name || event.actor?.display_login || username,
          authorAvatar: event.actor?.avatar_url,
        });
      }
    }

    return {
      commits,
      totalCount: commits.length,
      repos: Array.from(new Set(commits.map((c) => c.repoName))),
      lastSyncedAt: new Date().toISOString(),
    };
  } catch {
    return {
      commits: [],
      totalCount: 0,
      repos: [],
      lastSyncedAt: new Date().toISOString(),
    };
  }
}

export async function getGithubCommits(
  username: string = "rafaelmm16",
  perPage: number = 100
): Promise<CommitsData> {
  const headers = getGithubHeaders();

  try {
    const res = await fetch(
      `https://api.github.com/search/commits?q=author:${encodeURIComponent(username)}&sort=author-date&order=desc&per_page=${perPage}`,
      { headers }
    );

    if (!res.ok) {
      console.warn(
        `GitHub Search Commits API retornou status ${res.status}. Usando fallback de eventos públicos.`
      );
      return getFallbackCommitsFromEvents(username, headers);
    }

    const data: GitHubSearchCommitsResponse = await res.json();
    return parseSearchCommitsResponse(data);
  } catch (error) {
    console.error("Erro ao buscar commits do GitHub:", error);
    return getFallbackCommitsFromEvents(username, headers);
  }
}
