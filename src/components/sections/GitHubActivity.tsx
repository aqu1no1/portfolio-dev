import { getGitHubStats } from "@/lib/github";
import { buildHeatmap } from "@/lib/heatmap";
import { Section } from "@/components/ui/Section";
import { GitHubPanel } from "@/components/github/GitHubPanel";

export async function GitHubActivity() {
  const stats = await getGitHubStats();
  return (
    <Section id="github">
      <GitHubPanel stats={stats} cells={buildHeatmap(stats.calendar, undefined, undefined, 4)} />
    </Section>
  );
}
