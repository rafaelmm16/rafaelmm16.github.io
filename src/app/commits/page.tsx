import type { Metadata } from "next";
import { CommitsTimeline } from "@/components/commits-timeline";
import { getGithubCommits } from "@/data/commits";

export const metadata: Metadata = {
  title: "Histórico de Commits",
  description:
    "Histórico recente de commits públicos no perfil do GitHub de Rafael Merlo Mendes, atualizado automaticamente todos os dias.",
};

export default async function CommitsPage() {
  const commitsData = await getGithubCommits("rafaelmm16", 100);

  return <CommitsTimeline initialData={commitsData} username="rafaelmm16" />;
}
