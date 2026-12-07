import { HomeContent } from "@/components/home-content";
import { getGithubProjects } from "@/data/github";

export default async function Page() {
  const projects = await getGithubProjects("rafaelmm16", 10);

  return <HomeContent projects={projects} />;
}
