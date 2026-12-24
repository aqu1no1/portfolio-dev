import type { Localized, Text } from "./content";

export type CareerStep = {
  date: Text;
  title: Localized;
  description: Localized;
  badge?: Localized;
  state: "past" | "current" | "next";
};
