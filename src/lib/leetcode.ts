import "server-only";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { profile } from "@/data/profile";
import { leetcodeSample } from "@/data/leetcode-sample";

export const LEETCODE_REVALIDATE_SECONDS = 21600;

export type Difficulty = "Easy" | "Medium" | "Hard";

export type LeetCodeStats = {
  isSample: boolean;
  profileUrl: string;
  levels: { name: Difficulty; solved: number; total: number }[];
  ranking: string;
  acceptance: string;
  maxStreak: number | string;
  mainLanguage: string;
  topTopics: string[];
  calendar: Record<string, number>;
};

const QUERY = `
  query portfolioStats($username: String!) {
    allQuestionsCount { difficulty count }
    matchedUser(username: $username) {
      profile { ranking }
      submitStatsGlobal {
        acSubmissionNum { difficulty count submissions }
        totalSubmissionNum { difficulty count submissions }
      }
      languageProblemCount { languageName problemsSolved }
      tagProblemCounts {
        advanced { tagName problemsSolved }
        intermediate { tagName problemsSolved }
        fundamental { tagName problemsSolved }
      }
      userCalendar { streak submissionCalendar }
    }
  }
`;

type Count = { difficulty: string; count: number; submissions: number };
type Tag = { tagName: string; problemsSolved: number };

export type LeetCodeResponse = {
  data?: {
    allQuestionsCount: { difficulty: string; count: number }[];
    matchedUser: {
      profile: { ranking: number | null };
      submitStatsGlobal: { acSubmissionNum: Count[]; totalSubmissionNum: Count[] };
      languageProblemCount: { languageName: string; problemsSolved: number }[];
      tagProblemCounts: { advanced: Tag[]; intermediate: Tag[]; fundamental: Tag[] };
      userCalendar: { streak: number; submissionCalendar: string };
    } | null;
  };
  errors?: { message: string }[];
};

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

export function leetcodeProfileUrl(username: string | null) {
  return `https://leetcode.com/u/${username ?? "[username]"}/`;
}

export function parseLeetCode(json: LeetCodeResponse, username: string): LeetCodeStats {
  const user = json.data?.matchedUser;
  if (!json.data || !user) {
    throw new Error(`LeetCode: no data for "${username}" (${json.errors?.[0]?.message ?? "user not found"})`);
  }

  const find = <T extends { difficulty: string }>(list: T[], d: string) => list.find((c) => c.difficulty === d);
  const ac = user.submitStatsGlobal.acSubmissionNum;
  const total = user.submitStatsGlobal.totalSubmissionNum;

  const acceptedSubs = find(ac, "All")?.submissions ?? 0;
  const totalSubs = find(total, "All")?.submissions ?? 0;
  const acceptance = totalSubs > 0 ? `${((acceptedSubs / totalSubs) * 100).toFixed(1)}%` : "—";

  const mainLanguage =
    [...user.languageProblemCount].sort((a, b) => b.problemsSolved - a.problemsSolved)[0]?.languageName ?? "—";

  const { advanced, intermediate, fundamental } = user.tagProblemCounts;
  const topTopics = [...advanced, ...intermediate, ...fundamental]
    .sort((a, b) => b.problemsSolved - a.problemsSolved)
    .slice(0, 4)
    .map((t) => t.tagName);

  let calendar: Record<string, number> = {};
  try {
    calendar = JSON.parse(user.userCalendar.submissionCalendar || "{}");
  } catch {
    calendar = {};
  }

  return {
    isSample: false,
    profileUrl: leetcodeProfileUrl(username),
    levels: DIFFICULTIES.map((name) => ({
      name,
      solved: find(ac, name)?.count ?? 0,
      total: find(json.data!.allQuestionsCount, name)?.count ?? 0,
    })),
    ranking: user.profile.ranking ? `#${user.profile.ranking.toLocaleString("en-US")}` : "—",
    acceptance,
    maxStreak: user.userCalendar.streak,
    mainLanguage,
    topTopics,
    calendar,
  };
}

async function fetchLeetCode(username: string): Promise<LeetCodeStats> {
  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: `https://leetcode.com/u/${username}/`,
    },
    body: JSON.stringify({ query: QUERY, variables: { username } }),
    next: { revalidate: LEETCODE_REVALIDATE_SECONDS, tags: ["leetcode"] },
  });
  if (!res.ok) throw new Error(`LeetCode: HTTP ${res.status}`);
  return parseLeetCode((await res.json()) as LeetCodeResponse, username);
}

export async function getLeetCodeStats(): Promise<LeetCodeStats> {
  const username = profile.leetcodeUsername;
  if (!username) return leetcodeSample;

  try {
    return await fetchLeetCode(username);
  } catch (error) {
    if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD || process.env.NODE_ENV === "development") {
      console.warn(String(error), "→ using sample data");
      return leetcodeSample;
    }
    throw error;
  }
}
