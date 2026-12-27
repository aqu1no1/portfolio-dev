import type { Localized } from "@/types/content";

export type RoadStop = {
  year: string;
  label: Localized;
  title: Localized;
  description: Localized;
  y: number;
};

export const road: RoadStop[] = [
  {
    year: "2019",
    label: { en: "High school", pt: "Ensino médio" },
    title: { en: "High school starts", pt: "Começo do ensino médio" },
    description: {
      en: "E. E. Profª Neusa Figueiredo Marçal. Earlier, in elementary school, I qualified for the 2nd phase of OBMEP.",
      pt: "E. E. Profª Neusa Figueiredo Marçal. Antes, no ensino fundamental, me classifiquei para a 2ª fase da OBMEP.",
    },
    y: 220,
  },
  {
    year: "2020",
    label: { en: "Mechatronics", pt: "Mecatrônica" },
    title: { en: "Technical degree in Mechatronics", pt: "Técnico em Mecatrônica" },
    description: {
      en: "Etec Lauro Gomes, alongside high school. Programming classes are where I chose software.",
      pt: "Etec Lauro Gomes, junto com o ensino médio. Foi nas aulas de programação que escolhi o software.",
    },
    y: 80,
  },
  {
    year: "2021",
    label: { en: "Hovercraft", pt: "Hovercraft" },
    title: { en: "Hovercraft + graduation", pt: "Hovercraft + formatura" },
    description: {
      en: "Final project: a Bluetooth-controlled hovercraft. Finished high school and the technical degree.",
      pt: "TCC: um hovercraft controlado por Bluetooth. Concluí o ensino médio e o técnico.",
    },
    y: 180,
  },
  {
    year: "2024",
    label: { en: "UTFPR", pt: "UTFPR" },
    title: { en: "Software Engineering at UTFPR", pt: "Engenharia de Software na UTFPR" },
    description: {
      en: "Moved from São Bernardo do Campo to Cornélio Procópio for a federal university.",
      pt: "Saí de São Bernardo do Campo para Cornélio Procópio para estudar numa universidade federal.",
    },
    y: 50,
  },
  {
    year: "2025",
    label: { en: "First jobs", pt: "Primeiros empregos" },
    title: { en: "Unect Jr. and G4tech", pt: "Unect Jr. e G4tech" },
    description: {
      en: "Backend developer at Unect Jr. and full stack at G4tech, both since September.",
      pt: "Desenvolvedor back-end na Unect Jr. e full stack na G4tech, as duas desde setembro.",
    },
    y: 160,
  },
  {
    year: "2026",
    label: { en: "Now", pt: "Agora" },
    title: { en: "7th semester · 2027.1", pt: "7º período · 2027.1" },
    description: {
      en: "Finished the Currency Converter, building the Unect PR Assistant, contributing to TEDI and growing as a full stack developer.",
      pt: "Finalizei o Currency Converter e estou construindo o Unect PR Assistant, contribuindo no TEDI e crescendo como desenvolvedor full stack.",
    },
    y: 40,
  },
];
