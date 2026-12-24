import type { Localized, Text } from "@/types/content";

export type NowItem = { title: Text; note: Text };

export type NowCard = { icon: string; label: Localized; items: NowItem[] };

export const nowUpdatedAt: Localized = { en: "Oct 2026", pt: "out 2026" };

export const now: NowCard[] = [
  {
    icon: "∑",
    label: { en: "studying", pt: "estudando" },
    items: [
      {
        title: { en: "6th semester · UTFPR", pt: "6º período · UTFPR" },
        note: { en: "[subject you are enjoying]", pt: "[matéria que está curtindo]" },
      },
      {
        title: { en: "[Topic: e.g. system design]", pt: "[Tema: ex. system design]" },
        note: { en: "[course or source]", pt: "[curso ou fonte]" },
      },
    ],
  },
  {
    icon: "⌘",
    label: { en: "building", pt: "construindo" },
    items: [
      { title: "Currency Converter API", note: { en: "NestJS · scheduled rate sync", pt: "NestJS · sync agendado de cotações" } },
      { title: { en: "This portfolio", pt: "Este portfólio" }, note: "Next.js · HeroUI" },
    ],
  },
  {
    icon: "¶",
    label: { en: "reading", pt: "lendo" },
    items: [{ title: { en: "[Book title]", pt: "[Título do livro]" }, note: { en: "[author]", pt: "[autor]" } }],
  },
  {
    icon: "→",
    label: { en: "next up", pt: "próximo passo" },
    items: [
      {
        title: { en: "[Next goal: e.g. AWS certification]", pt: "[Próxima meta: ex. certificação AWS]" },
        note: { en: "[when]", pt: "[quando]" },
      },
    ],
  },
];
