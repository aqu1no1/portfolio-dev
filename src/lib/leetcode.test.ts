import { describe, expect, it } from "vitest";
import { parseLeetCode, type LeetCodeResponse } from "./leetcode";

const payload: LeetCodeResponse = {
  data: {
    allQuestionsCount: [
      { difficulty: "All", count: 3600 },
      { difficulty: "Easy", count: 900 },
      { difficulty: "Medium", count: 1900 },
      { difficulty: "Hard", count: 800 },
    ],
    matchedUser: {
      profile: { ranking: 123456 },
      submitStatsGlobal: {
        acSubmissionNum: [
          { difficulty: "All", count: 100, submissions: 150 },
          { difficulty: "Easy", count: 60, submissions: 80 },
          { difficulty: "Medium", count: 35, submissions: 60 },
          { difficulty: "Hard", count: 5, submissions: 10 },
        ],
        totalSubmissionNum: [{ difficulty: "All", count: 120, submissions: 200 }],
      },
      languageProblemCount: [
        { languageName: "Python3", problemsSolved: 20 },
        { languageName: "TypeScript", problemsSolved: 80 },
      ],
      tagProblemCounts: {
        advanced: [{ tagName: "Dynamic Programming", problemsSolved: 12 }],
        intermediate: [{ tagName: "Hash Table", problemsSolved: 30 }],
        fundamental: [
          { tagName: "Array", problemsSolved: 70 },
          { tagName: "String", problemsSolved: 25 },
          { tagName: "Sorting", problemsSolved: 5 },
        ],
      },
      userCalendar: { streak: 14, submissionCalendar: '{"1759449600": 3}' },
    },
  },
};

describe("parseLeetCode", () => {
  it("maps the GraphQL payload to the UI shape", () => {
    const stats = parseLeetCode(payload, "aquino");
    expect(stats.isSample).toBe(false);
    expect(stats.profileUrl).toBe("https://leetcode.com/u/aquino/");
    expect(stats.levels).toEqual([
      { name: "Easy", solved: 60, total: 900 },
      { name: "Medium", solved: 35, total: 1900 },
      { name: "Hard", solved: 5, total: 800 },
    ]);
    expect(stats.ranking).toBe("#123,456");
    expect(stats.acceptance).toBe("75.0%");
    expect(stats.maxStreak).toBe(14);
    expect(stats.mainLanguage).toBe("TypeScript");
    expect(stats.topTopics).toEqual(["Array", "Hash Table", "String", "Dynamic Programming"]);
    expect(stats.calendar).toEqual({ "1759449600": 3 });
  });

  it("throws when the user does not exist", () => {
    expect(() => parseLeetCode({ data: { allQuestionsCount: [], matchedUser: null } }, "ghost")).toThrow(/ghost/);
  });

  it("tolerates a broken calendar string", () => {
    const broken = structuredClone(payload);
    broken.data!.matchedUser!.userCalendar.submissionCalendar = "not json";
    expect(parseLeetCode(broken, "aquino").calendar).toEqual({});
  });
});
