import { DATA } from "@/data/resume";

export type ProjectCategory = "web" | "mobile" | "automation" | "other";

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  created_at: string;
}

export interface ProjectLinkItem {
  iconType: "globe" | "github";
  type: string;
  href: string;
}

export interface ProjectItem {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  description: string;
  technologies: readonly string[];
  links: readonly ProjectLinkItem[];
  image?: string;
  video?: string;
  stars?: number;
  language?: string | null;
  category: ProjectCategory;
}

function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    const formatted = date.toLocaleDateString("pt-BR", {
      month: "short",
      year: "numeric",
    });
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  } catch {
    return dateString;
  }
}

export function inferProjectCategory(
  technologies: readonly string[],
  title: string,
  description: string
): ProjectCategory {
  const haystack = [...technologies, title, description]
    .join(" ")
    .toLowerCase();

  if (
    haystack.includes("react native") ||
    haystack.includes("expo") ||
    haystack.includes("android") ||
    haystack.includes("mobile") ||
    haystack.includes("nativewind")
  ) {
    return "mobile";
  }

  if (
    haystack.includes("active directory") ||
    haystack.includes("powershell") ||
    haystack.includes("winrm") ||
    haystack.includes("python") ||
    haystack.includes("monitoramento") ||
    haystack.includes("automação")
  ) {
    return "automation";
  }

  if (
    haystack.includes("next.js") ||
    haystack.includes("react") ||
    haystack.includes("html") ||
    haystack.includes("css") ||
    haystack.includes("tailwind") ||
    haystack.includes("typescript") ||
    haystack.includes("javascript") ||
    haystack.includes("web")
  ) {
    return "web";
  }

  return "other";
}

function findCuratedProject(repo: GitHubRepo) {
  const repoName = repo.name.toLowerCase();
  const repoUrl = repo.html_url.toLowerCase();
  const homepageUrl = repo.homepage?.trim().toLowerCase();

  return DATA.projects.find((p) => {
    const pHref = p.href.toLowerCase();
    if (
      pHref === repoUrl ||
      pHref.endsWith(`/${repoName}`) ||
      (homepageUrl && pHref === homepageUrl) ||
      p.title.toLowerCase() === repoName
    ) {
      return true;
    }
    return p.links.some((link) => {
      const lHref = link.href.toLowerCase();
      return lHref === repoUrl || lHref.endsWith(`/${repoName}`);
    });
  });
}

function getFallbackProjects(limit: number): ProjectItem[] {
  return DATA.projects.slice(0, limit).map((p) => ({
    title: p.title,
    href: p.href,
    dates: p.dates,
    active: p.active,
    description: p.description,
    technologies: p.technologies,
    links: p.links.map((link) => ({
      iconType: link.type.toLowerCase() === "github" ? "github" : "globe",
      type: link.type,
      href: link.href,
    })),
    image: p.image,
    video: p.video,
    stars: 0,
    language: p.technologies[0] ?? null,
    category: inferProjectCategory(p.technologies, p.title, p.description),
  }));
}

export function mapReposToProjects(
  repos: GitHubRepo[],
  username: string = "rafaelmm16",
  limit: number = 10
): ProjectItem[] {
  const ignoredRepos = new Set([
    username.toLowerCase(),
    `${username.toLowerCase()}.github.io`,
  ]);

  const candidateRepos = repos.filter(
    (repo) =>
      !repo.fork &&
      !repo.archived &&
      !ignoredRepos.has(repo.name.toLowerCase())
  );

  const mapped = candidateRepos.map((repo) => {
    const existingMatch = findCuratedProject(repo);
    const curatedIndex = existingMatch
      ? DATA.projects.indexOf(existingMatch)
      : -1;

    const rawTags = [repo.language, ...(repo.topics || [])]
      .filter(Boolean)
      .map((t) => (t === "tyepscript" ? "TypeScript" : t!));
    const githubTechnologies = Array.from(new Set(rawTags));

    const links: ProjectLinkItem[] = [];

    if (repo.homepage && repo.homepage.trim().startsWith("http")) {
      links.push({
        type: "Website",
        href: repo.homepage.trim(),
        iconType: "globe",
      });
    }

    links.push({
      type: "GitHub",
      href: repo.html_url,
      iconType: "github",
    });

    const formattedTitle = repo.name.replace(/[-_]/g, " ");

    const technologies =
      existingMatch && existingMatch.technologies.length > 0
        ? existingMatch.technologies
        : githubTechnologies.length > 0
          ? githubTechnologies
          : ["GitHub"];

    const title = existingMatch?.title || formattedTitle;
    const description =
      existingMatch?.description ||
      repo.description ||
      "Projeto desenvolvido e disponível no GitHub.";

    const item: ProjectItem = {
      title,
      href:
        repo.homepage && repo.homepage.trim().startsWith("http")
          ? repo.homepage.trim()
          : existingMatch?.href || repo.html_url,
      dates: formatDate(repo.pushed_at),
      active: true,
      description,
      technologies,
      links,
      image: existingMatch?.image || "",
      video: existingMatch?.video || "",
      stars: repo.stargazers_count ?? 0,
      language: repo.language,
      category: inferProjectCategory(technologies, title, description),
    };

    return {
      item,
      curatedIndex,
      pushedAt: new Date(repo.pushed_at).getTime(),
    };
  });

  mapped.sort((a, b) => {
    if (a.curatedIndex !== -1 && b.curatedIndex !== -1) {
      return a.curatedIndex - b.curatedIndex;
    }
    if (a.curatedIndex !== -1) return -1;
    if (b.curatedIndex !== -1) return 1;
    return b.pushedAt - a.pushedAt;
  });

  return mapped.slice(0, limit).map((entry) => entry.item);
}

export async function getGithubProjects(
  username: string = "rafaelmm16",
  limit: number = 8
): Promise<ProjectItem[]> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "rafaelmm16-portfolio",
    };

    const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`,
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      console.warn(
        `GitHub API retornou status ${res.status}. Usando projetos estáticos de reserva.`
      );
      return getFallbackProjects(limit);
    }

    const repos: GitHubRepo[] = await res.json();
    return mapReposToProjects(repos, username, limit);
  } catch (error) {
    console.error("Erro ao buscar projetos do GitHub:", error);
    return getFallbackProjects(limit);
  }
}
