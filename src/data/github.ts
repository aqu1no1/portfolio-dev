import type { Localized } from "@/types/content";
import type { GitHubStats } from "@/lib/github";

export const pinnedDescriptions: Record<string, Localized> = {
  "currency-converter-api": {
    en: "Currency conversion REST API with NestJS and PostgreSQL.",
    pt: "API REST de conversão de moedas com NestJS e PostgreSQL.",
  },
  "hovercraft-etec": {
    en: "Final project: Bluetooth-controlled hovercraft with a PIC18F4550.",
    pt: "TCC: hovercraft controlado por Bluetooth com PIC18F4550.",
  },
  aqu1no1: { en: "My GitHub profile README.", pt: "README do meu perfil no GitHub." },
  "portfolio-dev": { en: "This site: Next.js, HeroUI and Tailwind.", pt: "Este site: Next.js, HeroUI e Tailwind." },
};

function sampleCalendar(): Record<string, number> {
  let seed = 11;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 1000;
  const calendar: Record<string, number> = {};
  for (let i = 363; i >= 0; i--) {
    const r = rnd();
    if (r < 0.45) continue;
    calendar[String(today - i * 86400)] = r < 0.7 ? 1 : r < 0.88 ? 3 : 6;
  }
  return calendar;
}

export const githubSample: GitHubStats = {
  isSample: true,
  profileUrl: "https://github.com/aqu1no1",
  username: "aqu1no1",
  contributions: "[000]",
  publicRepos: "[00]",
  longestStreak: "[00]",
  followers: "[00]",
  calendar: sampleCalendar(),
  languages: [
    { name: "TypeScript", color: "#3178c6", percent: 58 },
    { name: "JavaScript", color: "#f1e05a", percent: 16 },
    { name: "C", color: "#555555", percent: 10 },
    { name: "Java", color: "#b07219", percent: 8 },
  ],
  pinned: [
    {
      name: "currency-converter-api",
      description: "Currency conversion REST API with NestJS and PostgreSQL.",
      url: "https://github.com/aqu1no1/currency-converter-api",
      isPrivate: false,
      language: { name: "TypeScript", color: "#3178c6" },
    },
    {
      name: "hovercraft-etec",
      description: "Final project: Bluetooth-controlled hovercraft with a PIC18F4550.",
      url: "https://github.com/aqu1no1/hovercraft-etec",
      isPrivate: false,
      language: { name: "C", color: "#555555" },
    },
    {
      name: "aqu1no1",
      description: "My GitHub profile README.",
      url: "https://github.com/aqu1no1/aqu1no1",
      isPrivate: false,
      language: { name: "Markdown", color: "#083fa1" },
    },
    {
      name: "portfolio-dev",
      description: "This site: Next.js, HeroUI and Tailwind.",
      url: "https://github.com/aqu1no1/portfolio-dev",
      isPrivate: false,
      language: { name: "TypeScript", color: "#3178c6" },
    },
  ],
};
