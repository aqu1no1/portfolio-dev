import type { Text } from "@/types/content";
import type { ImageAsset } from "@/types/media";

export type UnectEvent = {
  title: Text;
  date: Text;
  caption: Text;
  photo: ImageAsset | null;
};

export const events: UnectEvent[] = [
  { title: "[Event name]", date: "[Month YEAR]", caption: "[What happened and your part in it]", photo: null },
  { title: "[Hackathon / workshop]", date: "[Month YEAR]", caption: "[Caption]", photo: null },
  { title: "[Team meetup]", date: "[Month YEAR]", caption: "[Caption]", photo: null },
  { title: "[Talk or presentation]", date: "[Month YEAR]", caption: "[Caption]", photo: null },
  { title: "[Junior enterprise event]", date: "[Month YEAR]", caption: "[Caption]", photo: null },
  { title: "[Client delivery]", date: "[Month YEAR]", caption: "[Caption]", photo: null },
];
