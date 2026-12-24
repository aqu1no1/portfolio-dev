import type { Localized, Text } from "@/types/content";

export type Machine = {
  kind: Localized;
  name: Text;
  main?: boolean;
  specs: { label: string; value: Text }[];
  note: Localized;
};

export type SetupItem = { name: string; href?: string; main?: boolean; description: Localized; tag: Text };

export type SetupGroup = { title: Localized; subtitle: Localized; items: SetupItem[] };

export const machinesGroup = {
  title: { en: "Machines", pt: "Máquinas" },
  subtitle: { en: "One to carry, one for the desk.", pt: "Uma para levar, outra para a mesa." },
};

export const machines: Machine[] = [
  {
    kind: { en: "laptop", pt: "notebook" },
    name: "Lenovo LOQ 15IRX9",
    main: true,
    specs: [
      { label: "CPU", value: "Intel Core i7-13650HX" },
      { label: "GPU", value: "NVIDIA GeForce RTX 4050 · 6 GB" },
      { label: "RAM", value: "16 GB" },
      { label: "SSD", value: "512 GB" },
      { label: "OS", value: "Ubuntu" },
    ],
    note: { en: "Focused on studies, projects and university.", pt: "Focado em estudos, projetos e faculdade." },
  },
  {
    kind: { en: "desktop", pt: "desktop" },
    name: { en: "Desktop PC", pt: "PC de mesa" },
    specs: [
      { label: "CPU", value: { en: "Intel Core i7 8th gen", pt: "Intel Core i7 8ª geração" } },
      { label: "GPU", value: "NVIDIA GeForce GTX 1660 Ti" },
      { label: "RAM", value: "16 GB" },
      { label: "OS", value: { en: "Dual boot: Windows and Ubuntu", pt: "Dual boot: Windows e Ubuntu" } },
    ],
    note: {
      en: "Projects on Ubuntu; on Windows, video editing and games to rest my head.",
      pt: "Projetos no Ubuntu; no Windows, edição de vídeo e jogos para descansar a cabeça.",
    },
  },
];

export const setupGroups: SetupGroup[] = [
  {
    title: { en: "Editors", pt: "Editores" },
    subtitle: { en: "Where the code gets written.", pt: "Onde o código é escrito." },
    items: [
      { name: "Zed", main: true, description: { en: "Main editor, every day.", pt: "Editor principal no dia a dia." }, tag: "editor" },
      { name: "VS Code", description: { en: "Secondary editor.", pt: "Editor secundário." }, tag: "editor" },
      {
        name: "Transparent One Dark",
        href: "https://zed.dev/extensions",
        description: { en: "Zed theme: One Dark with a transparent background.", pt: "Tema do Zed: One Dark com fundo transparente." },
        tag: { en: "theme", pt: "tema" },
      },
    ],
  },
  {
    title: { en: "Systems", pt: "Sistemas" },
    subtitle: { en: "Linux day to day.", pt: "Linux no dia a dia." },
    items: [
      {
        name: "Ubuntu",
        main: true,
        description: {
          en: "On the laptop and the PC. Where almost all development runs.",
          pt: "No notebook e no PC. Onde roda quase todo o desenvolvimento.",
        },
        tag: "linux",
      },
      {
        name: "Windows",
        description: {
          en: "On the PC, dual booting with Ubuntu, for video editing and games.",
          pt: "No PC, em dual boot com o Ubuntu, para edição de vídeo e jogos.",
        },
        tag: "dual boot",
      },
    ],
  },
  {
    title: { en: "Terminal", pt: "Terminal" },
    subtitle: { en: "Shell and command line.", pt: "Shell e linha de comando." },
    items: [
      { name: "Alacritty", main: true, description: { en: "GPU-accelerated terminal.", pt: "Terminal acelerado por GPU." }, tag: "terminal" },
      {
        name: "zsh + Oh My Zsh",
        description: { en: "Shell with Oh My Zsh plugins and themes.", pt: "Shell com plugins e temas do Oh My Zsh." },
        tag: "shell",
      },
      {
        name: "Git",
        description: { en: "Versioning everything, with Conventional Commits.", pt: "Versionamento de tudo, com Conventional Commits." },
        tag: "cli",
      },
    ],
  },
  {
    title: { en: "Tools", pt: "Ferramentas" },
    subtitle: { en: "APIs, databases and tests.", pt: "APIs, banco e testes." },
    items: [
      { name: "Postman", description: { en: "Testing and documenting REST APIs.", pt: "Testar e documentar APIs REST." }, tag: "api" },
      {
        name: "Bruno",
        description: { en: "API collections versioned with the repository.", pt: "Coleções de API versionadas junto com o repositório." },
        tag: "api",
      },
      {
        name: "Docker",
        description: {
          en: "PostgreSQL and local services without installing anything on the machine.",
          pt: "PostgreSQL e serviços locais sem instalar nada na máquina.",
        },
        tag: "infra",
      },
      {
        name: "DBeaver",
        description: { en: "Database client for PostgreSQL, MySQL and others.", pt: "Cliente de banco para PostgreSQL, MySQL e outros." },
        tag: "db",
      },
      {
        name: "Beekeeper Studio",
        description: { en: "Lightweight database client for quick queries.", pt: "Cliente de banco leve para consultas rápidas." },
        tag: "db",
      },
    ],
  },
  {
    title: { en: "AI", pt: "IA" },
    subtitle: { en: "Agents in the terminal.", pt: "Agentes no terminal." },
    items: [
      { name: "Claude Code", description: { en: "Coding agent in the terminal.", pt: "Agente de código no terminal." }, tag: "agent" },
      {
        name: "OpenCode + ChatGPT",
        description: {
          en: "Open source coding agent using ChatGPT models.",
          pt: "Agente de código open source usando modelos do ChatGPT.",
        },
        tag: "agent",
      },
    ],
  },
];
