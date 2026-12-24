import type { Project } from "@/types/project";

const viewCode = { en: "View code", pt: "Ver código" };

export const projects: Project[] = [
  {
    id: "currency-converter-api",
    name: "Currency Converter API",
    featured: true,
    badge: { en: "In progress", pt: "Em andamento" },
    live: true,
    role: "Solo · backend",
    description: {
      en: "REST API that converts amounts between currencies, with exchange rates kept up to date in PostgreSQL.",
      pt: "API REST de conversão de moedas, com as cotações sempre atualizadas no PostgreSQL.",
    },
    bullets: [
      {
        en: "NestJS with TypeORM migrations and validation with class-validator and Zod.",
        pt: "NestJS com migrations do TypeORM e validação com class-validator e Zod.",
      },
      {
        en: "A scheduled job (@nestjs/schedule) fetches rates from an external provider, with axios-retry.",
        pt: "Uma tarefa agendada (@nestjs/schedule) busca as cotações num provedor externo, com axios-retry.",
      },
      {
        en: "Rates are stored in the database, so the API keeps answering if the provider goes down.",
        pt: "As cotações ficam salvas no banco, então a API continua respondendo se o provedor cair.",
      },
      { en: "Swagger documentation and tests with Vitest.", pt: "Documentação com Swagger e testes com Vitest." },
    ],
    stack: ["NestJS", "TypeScript", "TypeORM", "PostgreSQL", "Zod", "Swagger", "Vitest"],
    cover: { type: "logo", src: "/images/logos/converter-logo-dark.svg", width: 332, height: 92, alt: "Converter logo" },
    links: [{ label: viewCode, href: "https://github.com/aqu1no1/currency-converter-api" }],
  },
  {
    id: "hovercraft",
    name: "Hovercraft",
    featured: true,
    badge: { en: "Final project · 2021", pt: "TCC · 2021" },
    role: { en: "Final project · Etec Lauro Gomes", pt: "TCC · Etec Lauro Gomes" },
    description: {
      en: "Small-scale air-cushion vehicle controlled over Bluetooth from an Android phone.",
      pt: "Veículo sobre colchão de ar em escala reduzida, controlado por Bluetooth a partir de um celular Android.",
    },
    bullets: [
      {
        en: "My part: electrical design and programming a PIC18F4550 in C (mikroC).",
        pt: "Minha parte: projeto elétrico e programação de um PIC18F4550 em C (mikroC).",
      },
      {
        en: "Two 2200 KV brushless motors with ESCs: one creates the air cushion, the other provides thrust; a servo moves the rudder.",
        pt: "Dois motores brushless de 2200 KV com ESCs: um gera o colchão de ar, o outro o empuxo; um servo move o leme.",
      },
      {
        en: "Commands arrive over UART at 9600 bps from an HC-06 module.",
        pt: "Comandos chegam por UART a 9600 bps a partir de um módulo HC-06.",
      },
      {
        en: "Aluminium parts modeled in Autodesk Inventor and built by the team.",
        pt: "Peças de alumínio modeladas no Autodesk Inventor e fabricadas pela equipe.",
      },
    ],
    stack: ["C", "mikroC", "PIC18F4550", "Bluetooth", "Autodesk Inventor"],
    cover: {
      type: "image",
      src: "/images/hovercraft/team-1.jpg",
      width: 1200,
      height: 900,
      alt: "Team with the finished hovercraft",
    },
    links: [
      { label: viewCode, href: "https://github.com/aqu1no1/hovercraft-etec" },
      {
        label: { en: "Final paper (PDF)", pt: "Trabalho (PDF)" },
        href: "https://github.com/aqu1no1/hovercraft-etec/blob/main/docs/TCC_Hovercraft.pdf",
      },
    ],
  },
  {
    id: "tedi",
    name: "TEDI",
    featured: false,
    badge: { en: "Contributing", pt: "Contribuindo" },
    role: { en: "Contributor · web, API and docs", pt: "Contribuidor · web, API e docs" },
    description: { en: "[What TEDI is and who it serves.]", pt: "[O que é o TEDI e para quem ele é.]" },
    bullets: [
      {
        en: "Contributing to the web app, the API and the documentation.",
        pt: "Contribuo no app web, na API e na documentação.",
      },
    ],
    stack: ["TypeScript", "React", "Node.js"],
    links: [],
  },
  {
    id: "clinic-platform",
    name: { en: "Clinic platform", pt: "Plataforma para clínicas" },
    featured: false,
    badge: { en: "Shipped", pt: "Entregue" },
    role: "Unect Jr. · back-end",
    description: {
      en: "Backend for systems used by medical clinics, built at Unect Jr.",
      pt: "Back-end de sistemas usados por clínicas médicas, desenvolvido na Unect Jr.",
    },
    bullets: [
      { en: "REST API, authentication and business rules.", pt: "API REST, autenticação e regras de negócio." },
      {
        en: "Data modeling with TypeORM on PostgreSQL; tests with Jest.",
        pt: "Modelagem de dados com TypeORM sobre PostgreSQL; testes com Jest.",
      },
    ],
    stack: ["NestJS", "PostgreSQL", "Docker", "Jest"],
    links: [],
  },
  {
    id: "portfolio",
    name: { en: "Personal portfolio", pt: "Portfólio pessoal" },
    featured: false,
    badge: { en: "In progress", pt: "Em construção" },
    role: { en: "In progress", pt: "Em construção" },
    description: {
      en: "This site: Next.js with static generation, in English and Portuguese.",
      pt: "Este site: Next.js com geração estática, em português e inglês.",
    },
    bullets: [
      {
        en: "Contact form through a Next.js Server Action and Resend; deployed on Vercel.",
        pt: "Formulário de contato com Server Action do Next.js e Resend; deploy na Vercel.",
      },
    ],
    stack: ["TypeScript", "Next.js", "Tailwind"],
    links: [{ label: viewCode, href: "https://github.com/aqu1no1/portfolio-dev" }],
  },
];
