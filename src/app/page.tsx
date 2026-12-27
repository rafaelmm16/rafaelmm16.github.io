import { HomeContent } from "@/components/home-content";
import { getFinanceOsRepos } from "@/data/finance-os";
import { getGithubProjects } from "@/data/github";

export default async function Page() {
  const [projects, financeOsRepos] = await Promise.all([
    getGithubProjects("rafaelmm16", 10),
    getFinanceOsRepos(),
  ]);

  return <HomeContent projects={projects} financeOsRepos={financeOsRepos} />;
}
