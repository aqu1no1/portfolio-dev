import type { Localized } from "@/types/content";
import type { ImageAsset } from "@/types/media";

export const subjects: Localized[] = [
  { en: "Programming", pt: "Programação" },
  { en: "Technical Drawing", pt: "Desenho Técnico" },
  { en: "Measurement and Control", pt: "Medição e Controle" },
  { en: "Manufacturing Technology", pt: "Tecnologia de Manufatura" },
  { en: "Mechanical Materials Technology", pt: "Tecnologia de Materiais Mecânicos" },
  { en: "Principles of Electronics", pt: "Princípios de Eletrônica" },
  { en: "Mechatronic Automation", pt: "Automação Mecatrônica" },
  { en: "Electrical Installations and Controls", pt: "Instalações e Comandos Elétricos" },
  { en: "Computer Applications", pt: "Aplicativos Informatizados" },
  { en: "Environmental and Occupational Safety", pt: "Segurança Ambiental e do Trabalho" },
];

export const handsOn = ["PIC18F4550", "C · mikroC", "Brushless & ESCs", "Bluetooth", "Autodesk Inventor"];

export const tcc = {
  meta: "TCC · Etec Lauro Gomes · 2021",
  year: "2021",
  title: "Hovercraft",
  team: "Kauan Dante Barbosa Arci, Mauricio Alves de Aquino, Simeoni Oliveira Almeida, Victor Araujo Cunha",
  advisors: "Prof. Eduardo Hilton, Prof. Alexandre Pasqualetti",
  specs: "PIC18F4550 · 2× brushless 2200 KV · HC-06 Bluetooth · LiPo 11.1 V",
  tags: ["C · mikroC", "PIC18F4550", "Bluetooth", "Autodesk Inventor", "Aluminum sheet"],
  paper: "https://github.com/aqu1no1/hovercraft-etec/blob/main/docs/TCC_Hovercraft.pdf",
  repo: "https://github.com/aqu1no1/hovercraft-etec",
  photos: [
    {
      src: "/images/hovercraft/team-1.jpg",
      width: 1200,
      height: 900,
      alt: "Team with the finished hovercraft at the Etec Lauro Gomes workshop",
    },
    {
      src: "/images/hovercraft/solo.jpg",
      width: 900,
      height: 1200,
      alt: "Mauricio holding the hovercraft, showing both fans",
    },
    { src: "/images/hovercraft/team-2.jpg", width: 1200, height: 900, alt: "Team with the hovercraft" },
    { src: "/images/hovercraft/team-3.jpg", width: 1200, height: 900, alt: "Team analyzing the hovercraft" },
  ] satisfies ImageAsset[],
};
