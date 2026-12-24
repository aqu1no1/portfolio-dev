import type { Text } from "@/types/content";

export type Recommendation = {
  name: string;
  initials: string;
  photo?: string;
  role: Text;
  context: Text;
  comment: Text;
  traits: Text[];
};

export const recommendations: Recommendation[] = [
  {
    name: "[Name]",
    initials: "G4",
    role: "[Role] · G4tech",
    context: "work · G4tech",
    comment: "[Comment from a coworker at G4tech: how Mauricio works, what he delivers and what stands out.]",
    traits: ["[proactive]", "[team player]", "[full stack]"],
  },
  {
    name: "[Name]",
    initials: "UJ",
    role: "[Role] · Unect Jr.",
    context: "work · Unect Jr.",
    comment: "[Comment from someone at Unect Jr.: how he anticipates problems and helps the team.]",
    traits: ["[problem solver]", "[backend]", "[reliable]"],
  },
  {
    name: "[Name]",
    initials: "UT",
    role: "[Classmate] · UTFPR",
    context: "university · UTFPR",
    comment: "[Comment from a classmate: group projects, attitude and what it is like to work with him.]",
    traits: ["[collaborative]", "[curious]", "[dedicated]"],
  },
  {
    name: "[Name]",
    initials: "PR",
    role: "[Professor / project lead] · UTFPR",
    context: "university · TEDI",
    comment: "[Comment from a professor or the TEDI lead about his contributions to the project.]",
    traits: ["[documentation]", "[ownership]", "[growth]"],
  },
];
