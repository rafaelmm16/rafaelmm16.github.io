import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { CommitsTimeline } from "@/components/commits-timeline";
import { getGithubCommits } from "@/data/commits";

export const metadata: Metadata = {
  title: "Histórico de Commits",
  description:
    "Histórico recente de commits públicos no perfil do GitHub de Rafael Merlo Mendes, atualizado automaticamente todos os dias.",
};

const BLUR_FADE_DELAY = 0.04;

export default async function CommitsPage() {
  const commitsData = await getGithubCommits("rafaelmm16", 100);

  return (
    <main className="min-h-dvh flex flex-col gap-10 relative">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            Voltar ao portfólio
          </Link>
          <Link
            href="https://github.com/rafaelmm16"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            @rafaelmm16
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
                Atividade no GitHub
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-2 items-center justify-center text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Histórico de Commits
            </h1>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed text-balance max-w-xl">
              Registro dos commits mais recentes nos meus repositórios públicos,
              sincronizado automaticamente todos os dias via GitHub Actions.
            </p>
          </div>
        </div>
      </BlurFade>

      <BlurFade delay={BLUR_FADE_DELAY * 3}>
        <CommitsTimeline initialData={commitsData} username="rafaelmm16" />
      </BlurFade>
    </main>
  );
}
