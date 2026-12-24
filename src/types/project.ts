import type { Localized, Text } from "./content";
import type { ImageAsset } from "./media";

export type ProjectCover =
  | { type: "image"; src: string; width: number; height: number; alt: string }
  | { type: "logo"; src: string; width: number; height: number; alt: string };

export type ProjectLink = { label: Text; href: string };

export type Project = {
  id: string;
  name: Text;
  featured: boolean;
  badge: Text;
  live?: boolean;
  role: Text;
  description: Text;
  bullets: Localized[];
  stack: string[];
  cover?: ProjectCover;
  photos?: ImageAsset[];
  links: ProjectLink[];
};
