import { getLeetCodeStats } from "@/lib/leetcode";
import { getBeecrowdStats } from "@/lib/beecrowd";
import { buildHeatmap } from "@/lib/heatmap";
import { Section } from "@/components/ui/Section";
import { PlatformTabs } from "@/components/problem-solving/PlatformTabs";

export async function ProblemSolving() {
  const [leetcode, beecrowd] = await Promise.all([getLeetCodeStats(), getBeecrowdStats()]);
  return (
    <Section id="problem-solving">
      <PlatformTabs leetcode={leetcode} beecrowd={beecrowd} cells={buildHeatmap(leetcode.calendar)} />
    </Section>
  );
}
