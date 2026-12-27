import type { AnimatedIconName } from "@/components/ui/AnimatedIcon";
import type { Localized, Text } from "@/types/content";

export type NowItem = { title: Text; note: Text; href?: string };

export type NowCard = { icon: AnimatedIconName; label: Localized; items: NowItem[] };

export const nowUpdatedAt: Localized = { en: "Dec 2026", pt: "dez 2026" };

export const now: NowCard[] = [
  {
    icon: "studying",
    label: { en: "studying", pt: "estudando" },
    items: [
      {
        title: { en: "7th semester · 2027.1", pt: "7º período · 2027.1" },
        note: { en: "Software Engineering · UTFPR", pt: "Engenharia de Software · UTFPR" },
      },
    ],
  },
  {
    icon: "building",
    label: { en: "building", pt: "construindo" },
    items: [],
  },
  {
    icon: "reading",
    label: { en: "reading", pt: "lendo" },
    items: [
      {
        title: {
          en: "Grokking Algorithms: An Illustrated Guide for Programmers and Other Curious People",
          pt: "Entendendo Algoritmos: Um guia ilustrado para programadores e outros curiosos",
        },
        note: "Aditya Y. Bhargava",
      },
    ],
  },
  {
    icon: "next",
    label: { en: "next up", pt: "próximo passo" },
    items: [
      {
        title: { en: "Development Manager", pt: "Gerente de Desenvolvimento" },
        note: "Unect Jr. · 2027.1",
      },
    ],
  },
];
