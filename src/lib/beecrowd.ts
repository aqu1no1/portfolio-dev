import data from "@/data/beecrowd.json";
import { profile } from "@/data/profile";

export type BeecrowdStats = {
  isSample: boolean;
  profileUrl: string;
  solved: string;
  points: string;
  rank: { global: string; brazil: string; utfpr: string };
  languages: string[];
  categories: { name: string; solved: number }[];
};

export async function getBeecrowdStats(): Promise<BeecrowdStats> {
  return {
    ...data,
    profileUrl: `https://judge.beecrowd.com/en/profile/${profile.beecrowdId ?? "[id]"}`,
  };
}
