import type { Localized } from "@/types/content";
import type { TechIconName } from "@/components/ui/TechIcon";

export type StackItem = { name: string; icon: TechIconName };

export type StackRow = { title: Localized; items: StackItem[]; dim?: boolean };

export const stackRows: StackRow[] = [
  {
    title: { en: "Languages", pt: "Linguagens" },
    items: [
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    title: { en: "Frontend", pt: "Frontend" },
    items: [
      { name: "React", icon: "react" },
      { name: "React Native", icon: "react" },
      { name: "Expo Go", icon: "expo" },
      { name: "Tailwind", icon: "tailwind" },
    ],
  },
  {
    title: { en: "Backend", pt: "Backend" },
    items: [
      { name: "NestJS", icon: "nestjs" },
      { name: "Node.js", icon: "node" },
      { name: "Express", icon: "express" },
    ],
  },
  {
    title: { en: "Databases", pt: "Bancos de dados" },
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    title: { en: "ORMs", pt: "ORMs" },
    items: [
      { name: "TypeORM", icon: "typeorm" },
      { name: "Prisma", icon: "prisma" },
    ],
  },
  {
    title: { en: "Testing", pt: "Testes" },
    items: [
      { name: "Jest", icon: "jest" },
      { name: "Vitest", icon: "vitest" },
      { name: "Postman", icon: "postman" },
      { name: "Bruno", icon: "bruno" },
    ],
  },
  {
    title: { en: "Infra", pt: "Infra" },
    items: [
      { name: "Docker", icon: "docker" },
      { name: "Azure", icon: "azure" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    title: { en: "At university", pt: "Na faculdade" },
    dim: true,
    items: [
      { name: "Java", icon: "java" },
      { name: "C", icon: "c" },
      { name: "C++", icon: "cplusplus" },
    ],
  },
  {
    title: { en: "Studying", pt: "Estudando" },
    dim: true,
    items: [
      { name: ".NET", icon: "dotnet" },
      { name: "Angular", icon: "angular" },
    ],
  },
];

export const setupTags: Localized[] = [
  { en: "hardware", pt: "hardware" },
  { en: "editor", pt: "editor" },
  { en: "terminal", pt: "terminal" },
  { en: "dev tools", pt: "ferramentas" },
  { en: "apps", pt: "apps" },
];
