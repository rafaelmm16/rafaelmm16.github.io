import type { GitHubRepo } from "@/data/github";

export const FINANCE_OS_ORG = {
  login: "Finance-SOS",
  name: "Finance OS",
  orgUrl: "https://github.com/Finance-SOS",
  appUrl: "https://www.osfinance.com.br/",
  lpUrl: "https://finance-sos.github.io/Finance-OS-LP/",
  docsUrl: "https://finance-sos.github.io/Finance-OS-Docs/",
  statusUrl: "https://finance-sos.github.io/Finance-OS-Status/",
  releasesUrl: "https://github.com/Finance-SOS/Finance-OS-Releases/releases/latest",
  avatarUrl: "https://avatars.githubusercontent.com/u/367114089?v=4",
  stack: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS v4",
    "Node.js",
    "Express",
    "MongoDB",
    "Capacitor (Android)",
    "Vitest",
  ],
} as const;

export type FinanceOsRepoKind =
  | "app"
  | "landing"
  | "releases"
  | "docs"
  | "status"
  | "profile"
  | "other";

export interface FinanceOsRepoItem {
  name: string;
  displayName: string;
  kind: FinanceOsRepoKind;
  htmlUrl: string;
  homepage: string | null;
  homepageLabelPt: string;
  homepageLabelEn: string;
  descriptionPt: string;
  descriptionEn: string;
  technologies: readonly string[];
  stars: number;
  language: string | null;
  dates: string;
}

interface CuratedFinanceOsRepo {
  name: string;
  displayName: string;
  kind: FinanceOsRepoKind;
  homepage?: string;
  homepageLabelPt: string;
  homepageLabelEn: string;
  descriptionPt: string;
  descriptionEn: string;
  technologies: readonly string[];
  fallbackDate: string;
}

const CURATED_REPOS: readonly CuratedFinanceOsRepo[] = [
  {
    name: "Finance-OS",
    displayName: "Finance OS",
    kind: "app",
    homepage: "https://www.osfinance.com.br/",
    homepageLabelPt: "Acessar App",
    homepageLabelEn: "Open App",
    descriptionPt:
      "Aplicação principal full-stack (Web, PWA e App Android) de controle financeiro pessoal em Bento Grid, com Assistente Financeiro 100% local, sincronização multi-dispositivo e conformidade LGPD.",
    descriptionEn:
      "Core full-stack personal finance platform (Web, PWA & native Android app) with Bento Grid dashboard, 100% local Financial Assistant, multi-device sync, and LGPD compliance.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS v4",
      "Express",
      "MongoDB",
      "Capacitor",
    ],
    fallbackDate: "Dez 2026",
  },
  {
    name: "Finance-OS-LP",
    displayName: "Finance OS — Landing Page",
    kind: "landing",
    homepage: "https://finance-sos.github.io/Finance-OS-LP/",
    homepageLabelPt: "Preview ao Vivo",
    homepageLabelEn: "Live Preview",
    descriptionPt:
      "Landing page institucional com preview interativo da v3.0 (incluindo o Assistente Local), vitrine de temas ao vivo, ferramentas gratuitas, controles de segurança e FAQ.",
    descriptionEn:
      "Marketing landing page featuring an interactive v3.0 app preview, live theme showcase, bento feature grid, security overview, free tools, and FAQ.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS v4"],
    fallbackDate: "Dez 2026",
  },
  {
    name: "Finance-OS-Releases",
    displayName: "Finance OS — Releases & APK",
    kind: "releases",
    homepage: "https://github.com/Finance-SOS/Finance-OS-Releases/releases/latest",
    homepageLabelPt: "Última Release",
    homepageLabelEn: "Latest Release",
    descriptionPt:
      "Hub público de distribuição do APK Android oficial com verificação de integridade SHA256SUMS.txt, changelog, roadmap público e canal de feedback.",
    descriptionEn:
      "Public distribution hub for the official Android APK with SHA256SUMS.txt integrity verification, changelogs, public roadmap, and feedback channel.",
    technologies: ["Android APK", "Capacitor", "GitHub Actions", "SHA-256"],
    fallbackDate: "Dez 2026",
  },
  {
    name: "Finance-OS-Docs",
    displayName: "Finance OS — Documentação",
    kind: "docs",
    homepage: "https://finance-sos.github.io/Finance-OS-Docs/",
    homepageLabelPt: "Abrir Docs",
    homepageLabelEn: "Read Docs",
    descriptionPt:
      "Central de ajuda oficial construída com VitePress, reunindo guias de Caixa ao vivo, importação CSV/OFX, comandos do Assistente Local, Android/PWA e privacidade LGPD.",
    descriptionEn:
      "Official VitePress help center covering live cash-flow guides, CSV/OFX imports, Local Assistant commands, Android/PWA setup, and LGPD privacy controls.",
    technologies: ["VitePress", "Markdown", "Documentação"],
    fallbackDate: "Dez 2026",
  },
  {
    name: "Finance-OS-Status",
    displayName: "Finance OS — Status & Uptime",
    kind: "status",
    homepage: "https://finance-sos.github.io/Finance-OS-Status/",
    homepageLabelPt: "Ver Status",
    homepageLabelEn: "Status Page",
    descriptionPt:
      "Página pública de status e monitoramento 24/7 com Upptime acompanhando disponibilidade e latência do app, rotas LGPD, assetlinks.json, Landing Page e Documentação.",
    descriptionEn:
      "Public 24/7 uptime monitor and status page powered by Upptime, tracking availability and latency across the app, LGPD routes, landing page, and docs.",
    technologies: ["Upptime", "GitHub Actions", "Monitoramento"],
    fallbackDate: "Dez 2026",
  },
  {
    name: ".github",
    displayName: ".github — Perfil da Organização",
    kind: "profile",
    homepage: "https://github.com/Finance-SOS",
    homepageLabelPt: "Ver Organização",
    homepageLabelEn: "View Org",
    descriptionPt:
      "Repositório da organização contendo o README público, banners em modo claro/escuro e políticas comunitárias (SECURITY.md, CONTRIBUTING.md e templates).",
    descriptionEn:
      "Organization profile repository with public README, light/dark banners, and shared community health policies (SECURITY.md, CONTRIBUTING.md, and templates).",
    technologies: ["Community Health", "Markdown", "GitHub"],
    fallbackDate: "Dez 2026",
  },
];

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

export function getFallbackFinanceOsRepos(): FinanceOsRepoItem[] {
  return CURATED_REPOS.map((repo) => ({
    name: repo.name,
    displayName: repo.displayName,
    kind: repo.kind,
    htmlUrl: `https://github.com/${FINANCE_OS_ORG.login}/${repo.name}`,
    homepage: repo.homepage ?? null,
    homepageLabelPt: repo.homepageLabelPt,
    homepageLabelEn: repo.homepageLabelEn,
    descriptionPt: repo.descriptionPt,
    descriptionEn: repo.descriptionEn,
    technologies: repo.technologies,
    stars: 0,
    language: repo.technologies[0] ?? null,
    dates: repo.fallbackDate,
  }));
}

export function mapFinanceOsRepos(repos: GitHubRepo[]): FinanceOsRepoItem[] {
  const activeRepos = repos.filter((repo) => !repo.archived);

  const mapped = activeRepos.map((repo) => {
    const curatedIndex = CURATED_REPOS.findIndex(
      (c) => c.name.toLowerCase() === repo.name.toLowerCase()
    );
    const curated = curatedIndex !== -1 ? CURATED_REPOS[curatedIndex] : null;

    const rawTags = [repo.language, ...(repo.topics || [])].filter(
      (tag): tag is string => Boolean(tag)
    );
    const githubTags = Array.from(new Set(rawTags));

    const validRepoHomepage =
      repo.homepage && repo.homepage.trim().startsWith("http")
        ? repo.homepage.trim()
        : null;

    const item: FinanceOsRepoItem = {
      name: repo.name,
      displayName: curated?.displayName || repo.name.replace(/[-_]/g, " "),
      kind: curated?.kind || "other",
      htmlUrl: repo.html_url,
      homepage: validRepoHomepage || curated?.homepage || null,
      homepageLabelPt: curated?.homepageLabelPt || "Website",
      homepageLabelEn: curated?.homepageLabelEn || "Website",
      descriptionPt:
        curated?.descriptionPt ||
        repo.description ||
        "Repositório parte do ecossistema Finance OS no GitHub.",
      descriptionEn:
        curated?.descriptionEn ||
        repo.description ||
        "Repository part of the Finance OS ecosystem on GitHub.",
      technologies:
        curated && curated.technologies.length > 0
          ? curated.technologies
          : githubTags.length > 0
            ? githubTags
            : ["GitHub"],
      stars: repo.stargazers_count ?? 0,
      language: repo.language,
      dates: formatDate(repo.pushed_at),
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

  return mapped.map((entry) => entry.item);
}

export async function getFinanceOsRepos(): Promise<FinanceOsRepoItem[]> {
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
      `https://api.github.com/orgs/${FINANCE_OS_ORG.login}/repos?sort=pushed&per_page=100`,
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      console.warn(
        `GitHub API (Finance-SOS) retornou status ${res.status}. Usando repositórios estáticos de reserva.`
      );
      return getFallbackFinanceOsRepos();
    }

    const repos: GitHubRepo[] = await res.json();
    const mapped = mapFinanceOsRepos(repos);
    return mapped.length > 0 ? mapped : getFallbackFinanceOsRepos();
  } catch (error) {
    console.error("Erro ao buscar repositórios da organização Finance-SOS:", error);
    return getFallbackFinanceOsRepos();
  }
}
