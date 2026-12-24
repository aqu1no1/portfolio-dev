import type { Localized } from "@/types/content";

export type WorkCard = { path: string; title: Localized; description: Localized };

export const unect = {
  logo: { src: "/images/logos/unect.svg", width: 400, height: 400, alt: "Unect Jr." },
  tags: ["NestJS", "TypeScript", "JavaScript", "PostgreSQL", "Docker", "Jest"],
  whatIDo: [
    {
      path: "/api",
      title: { en: "API development", pt: "Desenvolvimento de APIs" },
      description: {
        en: "Designing and building the endpoints the clinic systems rely on.",
        pt: "Projetando e construindo os endpoints de que os sistemas das clínicas dependem.",
      },
    },
    {
      path: "/rules",
      title: { en: "Business rules", pt: "Regras de negócio" },
      description: {
        en: "Translating how a clinic works into reliable backend logic.",
        pt: "Traduzindo o funcionamento de uma clínica em lógica de back-end confiável.",
      },
    },
    {
      path: "/db",
      title: { en: "Database", pt: "Banco de dados" },
      description: {
        en: "Modeling and maintaining the data layer in PostgreSQL.",
        pt: "Modelando e mantendo a camada de dados no PostgreSQL.",
      },
    },
    {
      path: "/team",
      title: { en: "Advising the team", pt: "Apoio ao time" },
      description: {
        en: "Anticipating problems and helping teammates get unblocked.",
        pt: "Antecipando problemas e ajudando o time a destravar.",
      },
    },
  ] satisfies WorkCard[],
};

export const g4tech = {
  logo: { src: "/images/logos/g4tech.svg", width: 400, height: 400, alt: "G4tech" },
  tags: ["React", "React Native", "TypeScript", "Node.js", "NestJS", "Tailwind", "Jest", "Vitest"],
  promotedOn: null as Localized | null,
  areas: [
    { title: "Web", note: "React" },
    { title: "Mobile", note: "React Native" },
    { title: "Backend", note: "Node.js · APIs" },
  ],
};
