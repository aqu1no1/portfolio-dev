import { describe, expect, it } from "vitest";
import { longestStreak, parseGitHub, topLanguages, type GitHubResponse } from "./github";

const payload: GitHubResponse = {
  data: {
    user: {
      followers: { totalCount: 12 },
      publicRepos: { totalCount: 9 },
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: 7,
          weeks: [
            {
              contributionDays: [
                { date: "2026-10-01", contributionCount: 2 },
                { date: "2026-10-02", contributionCount: 1 },
                { date: "2026-10-03", contributionCount: 0 },
                { date: "2026-10-04", contributionCount: 4 },
              ],
            },
          ],
        },
      },
      pinnedItems: {
        nodes: [
          {
            name: "currency-converter-api",
            description: "API",
            url: "https://github.com/aqu1no1/currency-converter-api",
            isPrivate: false,
            primaryLanguage: { name: "TypeScript", color: "#3178c6" },
          },
          { name: "notes", description: null, url: "https://github.com/aqu1no1/notes", isPrivate: true, primaryLanguage: null },
        ],
      },
      repositories: {
        nodes: [
          {
            languages: {
              edges: [
                { size: 600, node: { name: "TypeScript", color: "#3178c6" } },
                { size: 200, node: { name: "CSS", color: null } },
              ],
            },
          },
          { languages: { edges: [{ size: 200, node: { name: "C", color: "#555555" } }] } },
        ],
      },
    },
  },
};

describe("parseGitHub", () => {
  it("maps the GraphQL payload to the UI shape", () => {
    const stats = parseGitHub(payload, "aqu1no1");
    expect(stats).toMatchObject({
      isSample: false,
      profileUrl: "https://github.com/aqu1no1",
      contributions: 7,
      publicRepos: 9,
      followers: 12,
      longestStreak: 2,
    });
    expect(stats.calendar).toEqual({
      [String(Date.UTC(2026, 9, 1) / 1000)]: 2,
      [String(Date.UTC(2026, 9, 2) / 1000)]: 1,
      [String(Date.UTC(2026, 9, 4) / 1000)]: 4,
    });
    expect(stats.pinned[1]).toEqual({
      name: "notes",
      description: null,
      url: "https://github.com/aqu1no1/notes",
      isPrivate: true,
      language: null,
    });
  });

  it("throws when the user does not exist", () => {
    expect(() => parseGitHub({ data: { user: null } }, "ghost")).toThrow(/ghost/);
  });
});

describe("topLanguages", () => {
  it("sums bytes across repos and returns percentages", () => {
    expect(topLanguages(payload.data!.user!.repositories.nodes)).toEqual([
      { name: "TypeScript", color: "#3178c6", percent: 60 },
      { name: "CSS", color: "#8a8a8a", percent: 20 },
      { name: "C", color: "#555555", percent: 20 },
    ]);
  });

  it("returns nothing when there is no code", () => {
    expect(topLanguages([])).toEqual([]);
  });
});

describe("longestStreak", () => {
  it("counts consecutive days with contributions, in date order", () => {
    expect(
      longestStreak([
        { date: "2026-01-03", contributionCount: 1 },
        { date: "2026-01-01", contributionCount: 1 },
        { date: "2026-01-02", contributionCount: 3 },
        { date: "2026-01-04", contributionCount: 0 },
        { date: "2026-01-05", contributionCount: 1 },
      ]),
    ).toBe(3);
  });
});
