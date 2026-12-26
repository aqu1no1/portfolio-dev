import type { CareerStep } from "@/types/career";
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
  career: [
    {
      date: { en: "Sep 2025", pt: "set 2025" },
      title: { en: "Backend Developer", pt: "Desenvolvedor Back-end" },
      description: {
        en: "APIs, business rules and database for the clinic systems.",
        pt: "APIs, regras de negócio e banco de dados dos sistemas das clínicas.",
      },
      state: "current",
    },
    {
      date: "2027.1",
      badge: { en: "next", pt: "próximo" },
      title: { en: "Development Manager", pt: "Gerente de Desenvolvimento" },
      description: {
        en: "My role in the next Unect Jr. cycle.",
        pt: "Meu cargo no próximo ciclo da Unect Jr.",
      },
      state: "next",
    },
  ] satisfies CareerStep[],
};

export const g4tech = {
  logo: { src: "/images/logos/g4tech.svg", width: 400, height: 400, alt: "G4tech" },
  tags: ["React", "React Native", "TypeScript", "Node.js", "NestJS", "Tailwind", "Jest", "Vitest"],
  career: [
    {
      date: { en: "Sep 2025", pt: "set 2025" },
      title: { en: "Software Development Intern", pt: "Estagiário em Desenvolvimento de Software" },
      description: { en: "Started on web and mobile features.", pt: "Comecei em funcionalidades web e mobile." },
      state: "past",
    },
    {
      date: { en: "[Month YEAR]", pt: "[mês ANO]" },
      badge: { en: "promoted", pt: "promovido" },
      title: { en: "Full Stack Developer", pt: "Desenvolvedor Full Stack" },
      description: {
        en: "Owning features across front end, mobile and backend.",
        pt: "Responsável por funcionalidades no front-end, mobile e back-end.",
      },
      state: "current",
    },
  ] satisfies CareerStep[],
  areas: [
    { title: "Web", note: "React" },
    { title: "Mobile", note: "React Native" },
    { title: "Backend", note: "Node.js · APIs" },
  ],
};
