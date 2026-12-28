import type { Text } from "@/types/content";
import type { ImageAsset } from "@/types/media";

export type UnectEvent = {
  title: Text;
  date: Text;
  caption: Text;
  photo: ImageAsset;
};

const londrinaJunior = {
  title: "Londrina Júnior",
  date: "2026.2",
  caption: {
    en: "Regional gathering of junior enterprises, with talks and networking, in Londrina",
    pt: "Encontro de empresas juniores da região, com palestras e networking, em Londrina",
  },
};

const idealize = {
  title: "Idealize",
  date: "2026.2",
  caption: {
    en: "Annual awards for the region's junior enterprises, in Londrina",
    pt: "Premiação anual das empresas juniores da região, em Londrina",
  },
};

export const events: UnectEvent[] = [
  {
    ...londrinaJunior,
    photo: { src: "/images/unect-events/londrina-junior-2026-2-team.jpg", width: 1600, height: 1066, alt: "Unect Jr. team outdoors holding the company flag" },
  },
  {
    ...londrinaJunior,
    photo: { src: "/images/unect-events/londrina-junior-2026-2-stage.jpg", width: 1600, height: 1066, alt: "Unect Jr. team on stage with the company flag" },
  },
  {
    ...idealize,
    photo: { src: "/images/unect-events/idealize-2026-2-team.jpg", width: 1600, height: 1200, alt: "Unect Jr. members lined up at the awards event" },
  },
  {
    ...idealize,
    photo: { src: "/images/unect-events/idealize-2026-2-group.jpg", width: 1600, height: 1200, alt: "Five Unect Jr. members at the awards event" },
  },
  {
    ...idealize,
    photo: { src: "/images/unect-events/idealize-2026-2-mirror.jpg", width: 1200, height: 1600, alt: "Unect Jr. members in a mirror selfie at the awards event" },
  },
];
