import "server-only";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import type { NowItem } from "@/data/now";
import { REVALIDATE_SECONDS, withSample } from "@/lib/with-sample";

const ACTIVE_DAYS = 30;
const MAX_REPOS = 3;
const DAY_MS = 86_400_000;

export type PushedRepo = {
  name: string;
  html_url: string;
  language: string | null;
  pushed_at: string | null;
  fork: boolean;
  archived: boolean;
  private: boolean;
};

export function activeRepos(repos: PushedRepo[], username: string, now: number): PushedRepo[] {
  const since = now - ACTIVE_DAYS * DAY_MS;
  return repos
    .filter((repo) => !repo.fork && !repo.archived && !repo.private && repo.name !== username)
    .filter((repo) => repo.pushed_at !== null && Date.parse(repo.pushed_at) >= since)
    .sort((a, b) => Date.parse(b.pushed_at!) - Date.parse(a.pushed_at!))
    .slice(0, MAX_REPOS);
}

export function toNowItem(repo: PushedRepo): NowItem {
  const project = projects.find((p) => p.links.some((link) => link.href === repo.html_url));
  return {
    title: project?.name ?? repo.name,
    note: project ? project.stack.slice(0, 3).join(" · ") : (repo.language ?? "GitHub"),
    href: repo.html_url,
  };
}

async function fetchBuilding(): Promise<NowItem[]> {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=pushed&per_page=30`, {
    headers: { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) },
    signal: AbortSignal.timeout(10_000),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["github"] },
  });
  if (!res.ok) throw new Error(`GitHub repos: HTTP ${res.status}`);
  return activeRepos((await res.json()) as PushedRepo[], profile.githubUsername, Date.now()).map(toNowItem);
}

export async function getBuilding(): Promise<NowItem[]> {
  return withSample(fetchBuilding, []);
}
