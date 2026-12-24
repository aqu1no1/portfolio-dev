import "server-only";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { profile } from "@/data/profile";
import { githubSample } from "@/data/github";

export const GITHUB_REVALIDATE_SECONDS = 21600;
const TOP_LANGUAGES = 4;

export type GitHubLanguage = { name: string; color: string; percent: number };

export type GitHubRepo = {
  name: string;
  description: string | null;
  url: string;
  isPrivate: boolean;
  language: { name: string; color: string } | null;
};

export type GitHubStats = {
  isSample: boolean;
  profileUrl: string;
  username: string;
  contributions: number | string;
  publicRepos: number | string;
  longestStreak: number | string;
  followers: number | string;
  calendar: Record<string, number>;
  languages: GitHubLanguage[];
  pinned: GitHubRepo[];
};

const QUERY = `
  query portfolioGitHub($login: String!) {
    user(login: $login) {
      followers { totalCount }
      publicRepos: repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount } }
        }
      }
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            isPrivate
            primaryLanguage { name color }
          }
        }
      }
      repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
        nodes {
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges { size node { name color } }
          }
        }
      }
    }
  }
`;

type Day = { date: string; contributionCount: number };

export type RepoLanguages = { languages: { edges: { size: number; node: { name: string; color: string | null } }[] } };

export type GitHubResponse = {
  data?: {
    user: {
      followers: { totalCount: number };
      publicRepos: { totalCount: number };
      contributionsCollection: {
        contributionCalendar: { totalContributions: number; weeks: { contributionDays: Day[] }[] };
      };
      pinnedItems: {
        nodes: {
          name: string;
          description: string | null;
          url: string;
          isPrivate: boolean;
          primaryLanguage: { name: string; color: string | null } | null;
        }[];
      };
      repositories: { nodes: RepoLanguages[] };
    } | null;
  };
  errors?: { message: string }[];
};

export function longestStreak(days: Day[]): number {
  let best = 0;
  let current = 0;
  for (const day of [...days].sort((a, b) => a.date.localeCompare(b.date))) {
    current = day.contributionCount > 0 ? current + 1 : 0;
    best = Math.max(best, current);
  }
  return best;
}

export function topLanguages(repos: RepoLanguages[], limit = TOP_LANGUAGES): GitHubLanguage[] {
  const totals = new Map<string, { size: number; color: string }>();
  for (const repo of repos) {
    for (const { size, node } of repo.languages.edges) {
      const entry = totals.get(node.name) ?? { size: 0, color: node.color ?? "#8a8a8a" };
      entry.size += size;
      totals.set(node.name, entry);
    }
  }
  const sum = [...totals.values()].reduce((acc, l) => acc + l.size, 0);
  if (sum === 0) return [];
  return [...totals.entries()]
    .sort((a, b) => b[1].size - a[1].size)
    .slice(0, limit)
    .map(([name, { size, color }]) => ({ name, color, percent: Math.round((size / sum) * 100) }));
}

export function parseGitHub(json: GitHubResponse, username: string): GitHubStats {
  const user = json.data?.user;
  if (!user) {
    throw new Error(`GitHub: no data for "${username}" (${json.errors?.[0]?.message ?? "user not found"})`);
  }

  const { contributionCalendar } = user.contributionsCollection;
  const days = contributionCalendar.weeks.flatMap((w) => w.contributionDays);
  const calendar: Record<string, number> = {};
  for (const day of days) {
    if (day.contributionCount > 0) calendar[String(Date.parse(`${day.date}T00:00:00Z`) / 1000)] = day.contributionCount;
  }

  return {
    isSample: false,
    profileUrl: `https://github.com/${username}`,
    username,
    contributions: contributionCalendar.totalContributions,
    publicRepos: user.publicRepos.totalCount,
    longestStreak: longestStreak(days),
    followers: user.followers.totalCount,
    calendar,
    languages: topLanguages(user.repositories.nodes),
    pinned: user.pinnedItems.nodes.map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.url,
      isPrivate: repo.isPrivate,
      language: repo.primaryLanguage
        ? { name: repo.primaryLanguage.name, color: repo.primaryLanguage.color ?? "#8a8a8a" }
        : null,
    })),
  };
}

async function fetchGitHub(username: string, token: string): Promise<GitHubStats> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ query: QUERY, variables: { login: username } }),
    next: { revalidate: GITHUB_REVALIDATE_SECONDS, tags: ["github"] },
  });
  if (!res.ok) throw new Error(`GitHub: HTTP ${res.status}`);
  return parseGitHub((await res.json()) as GitHubResponse, username);
}

export async function getGitHubStats(): Promise<GitHubStats> {
  const token = process.env.GITHUB_TOKEN;
  const username = profile.githubUsername;
  if (!token) return githubSample;

  try {
    return await fetchGitHub(username, token);
  } catch (error) {
    if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD || process.env.NODE_ENV === "development") {
      console.warn(String(error), "→ using sample data");
      return githubSample;
    }
    throw error;
  }
}
