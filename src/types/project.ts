import type { Localized, Text } from "./content";
import type { ImageAsset } from "./media";

export type ProjectCover =
  | ({ type: "image" } & ImageAsset)
  | { type: "devices"; web: ImageAsset; app?: ImageAsset }
  | { type: "chat"; avatar: string; sender: string; heading: Localized; lines: Localized[]; action: Localized; time: string };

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
  document?: { src: string; title: Localized };
  links: ProjectLink[];
};
