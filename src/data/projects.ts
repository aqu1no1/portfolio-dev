import { tcc } from "@/data/mechatronics";
import type { Project } from "@/types/project";

const viewCode = { en: "View code", pt: "Ver código" };

export const projects: Project[] = [
  {
    id: "unect-pr-assistant",
    name: "Unect PR Assistant",
    featured: true,
    badge: { en: "In progress", pt: "Em andamento" },
    live: true,
    role: { en: "Internal tool for Unect Jr. · backend", pt: "Sistema interno para a Unect Jr. · back-end" },
    description: {
      en: "Tracks pull requests, works out who has to act for each one to move forward and lets that person know on Telegram.",
      pt: "Acompanha Pull Requests, identifica quem precisa agir para cada um avançar e avisa essa pessoa pelo Telegram.",
    },
    bullets: [
      {
        en: "Read-only GitHub App: secure, idempotent webhooks, plus a periodic sync that fixes whatever they miss.",
        pt: "GitHub App somente leitura: webhooks seguros e idempotentes, mais uma sincronização periódica que corrige o que faltar.",
      },
      {
        en: "Redis and BullMQ queues process events and send alerts through n8n, without repeating the same one.",
        pt: "Filas com Redis e BullMQ processam os eventos e enviam os avisos pelo n8n, sem repetir o mesmo aviso.",
      },
      {
        en: "Access by role and by project: each person only sees the projects they belong to.",
        pt: "Acesso por papel e por projeto: cada pessoa só vê os projetos de que participa.",
      },
      {
        en: "Health checks, metrics and tests with Vitest. The MVP is in its final stage, before the pilot.",
        pt: "Health checks, métricas e testes com Vitest. O MVP está na etapa final, antes do piloto.",
      },
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Redis", "BullMQ", "n8n", "Docker"],
    cover: {
      type: "chat",
      avatar: "/images/logos/unect.svg",
      sender: "Unect PR Assistant",
      heading: { en: "New pending action", pt: "Nova pendência" },
      lines: [
        { en: "Repository: acme/repo", pt: "Repositório: acme/repo" },
        { en: "PR: #7", pt: "PR: #7" },
        { en: "Pending: review", pt: "Pendência: Review pendente" },
        { en: "Open for: 5 hours", pt: "Em aberto há: 5 horas" },
      ],
      action: { en: "Open on GitHub", pt: "Abrir no GitHub" },
      time: "14:00",
    },
    links: [{ label: viewCode, href: "https://github.com/aqu1no1/unect-pr-assistant" }],
  },
  {
    id: "currency-converter",
    name: "Currency Converter",
    featured: true,
    badge: { en: "Finished", pt: "Finalizado" },
    role: "Solo · full stack",
    description: {
      en: "Currency conversion platform with daily exchange rates since 2000: a REST API, a website and a mobile app.",
      pt: "Plataforma de conversão de moedas com cotações diárias desde 2000: API REST, site e app mobile.",
    },
    bullets: [
      {
        en: "API: a daily job syncs rates from Frankfurter into PostgreSQL. Requests always read from the database, never from the provider.",
        pt: "API: uma tarefa diária sincroniza as cotações da Frankfurter no PostgreSQL. As requisições sempre leem do banco, nunca do provedor.",
      },
      {
        en: "Web: converter, daily rates and history charts, with the page state kept in the URL.",
        pt: "Web: conversor, cotações do dia e gráficos de histórico, com o estado da página na URL.",
      },
      {
        en: "App: React Native with Expo, still showing the latest rates when offline.",
        pt: "App: React Native com Expo, que continua mostrando as últimas cotações sem internet.",
      },
      {
        en: "Ten currencies, in Portuguese, English and Spanish, with light and dark themes.",
        pt: "Dez moedas, em português, inglês e espanhol, com temas claro e escuro.",
      },
    ],
    stack: ["TypeScript", "NestJS", "PostgreSQL", "TypeORM", "React", "React Native", "Expo", "TanStack Query"],
    cover: {
      type: "devices",
      web: { src: "/images/converter/web-home.jpg", width: 900, height: 563, alt: "Converter website home page" },
      app: { src: "/images/converter/app-home.jpg", width: 390, height: 844, alt: "Converter mobile app, home screen" },
    },
    photos: [
      { src: "/images/converter/web-home.jpg", width: 900, height: 563, alt: "Converter website home page" },
      { src: "/images/converter/web-converter.jpg", width: 900, height: 563, alt: "Converter website, conversion page" },
      { src: "/images/converter/app-home.jpg", width: 390, height: 844, alt: "Converter mobile app, home screen" },
      { src: "/images/converter/app-converter.jpg", width: 390, height: 844, alt: "Converter mobile app, conversion screen" },
    ],
    links: [
      { label: "API", href: "https://github.com/aqu1no1/currency-converter-api" },
      { label: "Web", href: "https://github.com/aqu1no1/currency-converter-web" },
      { label: "App", href: "https://github.com/aqu1no1/currency-converter-app" },
    ],
  },
  {
    id: "url-shortener",
    name: "URL Shortener",
    featured: true,
    badge: { en: "Finished", pt: "Finalizado" },
    role: { en: "Solo · backend", pt: "Solo · back-end" },
    description: {
      en: "REST API that turns long URLs into short codes and counts how many times each one is accessed.",
      pt: "API REST que encurta URLs longas em códigos curtos e conta quantas vezes cada um é acessado.",
    },
    bullets: [
      {
        en: "Random 6-character codes, with collision handling and access statistics.",
        pt: "Códigos aleatórios de 6 caracteres, com tratamento de colisão e estatísticas de acesso.",
      },
      {
        en: "Consistent responses and Problem Details (RFC 9457) errors, in Portuguese and English.",
        pt: "Respostas padronizadas e erros em Problem Details (RFC 9457), em português e inglês.",
      },
      {
        en: "Rate limit per IP, Swagger documentation and integration and E2E tests with Vitest.",
        pt: "Limite de requisições por IP, documentação com Swagger e testes de integração e E2E com Vitest.",
      },
      {
        en: "The screens shown are my design prototype for the front end; the finished part is the API.",
        pt: "As telas mostradas são o protótipo de design que fiz para o front-end; a parte finalizada é a API.",
      },
    ],
    stack: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Docker", "Swagger", "Vitest"],
    cover: {
      type: "devices",
      web: { src: "/images/url-shortener/home.jpg", width: 1280, height: 800, alt: "URL Shortener design, home page" },
    },
    photos: [
      { src: "/images/url-shortener/home.jpg", width: 1280, height: 800, alt: "URL Shortener design, home page" },
      { src: "/images/url-shortener/shorten.jpg", width: 1280, height: 800, alt: "URL Shortener design, shorten a link" },
      { src: "/images/url-shortener/details.jpg", width: 1280, height: 800, alt: "URL Shortener design, link details" },
      { src: "/images/url-shortener/stats.jpg", width: 1280, height: 800, alt: "URL Shortener design, access statistics" },
    ],
    links: [{ label: viewCode, href: "https://github.com/aqu1no1/nest-url-shortener" }],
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
      src: "/images/hovercraft/animated.svg",
      width: 1400,
      height: 530,
      alt: "Animated illustration of the hovercraft, with both fans spinning",
    },
    photos: tcc.photos.slice(0, 1),
    document: {
      src: "/docs/tcc-hovercraft.pdf",
      title: { en: "Final paper (in Portuguese)", pt: "Documento do TCC" },
    },
    links: [
      { label: viewCode, href: "https://github.com/aqu1no1/hovercraft-etec" },
      {
        label: { en: "Final paper (PDF)", pt: "Trabalho (PDF)" },
        href: "/docs/tcc-hovercraft.pdf",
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
