import type { Localized } from "@/types/content";

export type LayerId = "ui" | "api" | "db";

export type Layer = { id: LayerId; code: string; title: Localized; description: Localized; stack: string[] };

export const layers: Layer[] = [
  {
    id: "ui",
    code: "<UI />",
    title: { en: "Interface", pt: "Interface" },
    description: {
      en: "Screens for web and mobile that feel simple to use.",
      pt: "Telas para web e mobile simples de usar.",
    },
    stack: ["React", "React Native", "Expo", "Tailwind"],
  },
  {
    id: "api",
    code: "/api",
    title: { en: "API & business rules", pt: "API e regras de negócio" },
    description: {
      en: "REST endpoints, authentication and the rules that make the product work.",
      pt: "Endpoints REST, autenticação e as regras que fazem o produto funcionar.",
    },
    stack: ["NestJS", "Node.js", "TypeScript", "Jest"],
  },
  {
    id: "db",
    code: "SELECT *",
    title: { en: "Database", pt: "Banco de dados" },
    description: {
      en: "Data modeled to stay consistent and fast.",
      pt: "Dados modelados para ficarem consistentes e rápidos.",
    },
    stack: ["PostgreSQL", "TypeORM", "Prisma"],
  },
];
