import type { LeetCodeStats } from "@/lib/leetcode";

function sampleCalendar(): Record<string, number> {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 1000;
  const calendar: Record<string, number> = {};
  for (let i = 363; i >= 0; i--) {
    const r = rnd();
    if (r < 0.62) continue;
    calendar[String(today - i * 86400)] = r < 0.8 ? 1 : r < 0.93 ? 2 : 3;
  }
  return calendar;
}

export const leetcodeSample: LeetCodeStats = {
  isSample: true,
  profileUrl: "https://leetcode.com/u/[username]/",
  levels: [
    { name: "Easy", solved: 60, total: 900 },
    { name: "Medium", solved: 35, total: 1900 },
    { name: "Hard", solved: 5, total: 850 },
  ],
  ranking: "[#000,000]",
  acceptance: "[00%]",
  maxStreak: "[00]",
  mainLanguage: "[TypeScript]",
  topTopics: ["[Arrays]", "[Hash Table]", "[Two Pointers]", "[Dynamic Programming]"],
  calendar: sampleCalendar(),
};
