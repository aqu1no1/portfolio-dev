# Stack

Versões instaladas (ver `package-lock.json`). Node.js 24.

## Dependências

| Biblioteca | Versão | Função |
| --- | --- | --- |
| `next` | 16.3.8 | Framework (App Router, geração estática, Server Actions, `next/image`, `next/font`, OG image) |
| `react` / `react-dom` | 19.2.8 | UI; `useActionState` no formulário de contato |
| `tailwindcss` + `@tailwindcss/postcss` | 4.3.3 | Estilos; tokens em `@theme` no `src/app/globals.css` |
| `@heroui/react` / `@heroui/styles` | 3.2.6 | `Modal` (TCC e lightbox) e `Tabs` (LeetCode/beecrowd) |
| `react-aria-components`, `react-aria`, `@react-aria/*`, `@internationalized/date` | — | Dependências do HeroUI v3 |
| `framer-motion` | 14.0.0 | Revelar ao rolar (`Reveal`) e linha da trajetória que se desenha |
| `simple-icons` | 16.36.0 | Ícones das tecnologias (`TechIcon`) |
| `server-only` | 0.0.1 | Impede que `lib/github.ts` e `lib/leetcode.ts` vão para o cliente |

## Desenvolvimento

| Biblioteca | Versão | Função |
| --- | --- | --- |
| `typescript` | 5.9.3 | Tipagem (`npm run typecheck`) |
| `vitest` | 5.0.3 | Testes |
| `@testing-library/react` + `@testing-library/dom` | 16.3.3 | Teste do `LanguageProvider` |
| `jsdom` | 30.1.1 | Ambiente de DOM dos testes |
| `@vitejs/plugin-react` | 6.1.1 | JSX nos testes |
| `eslint` + `eslint-config-next` | 9.39.5 / 16.3.8 | Lint (`core-web-vitals` + TypeScript) |

## Serviços externos

| Serviço | Uso | Sem configuração |
| --- | --- | --- |
| GitHub GraphQL API | Seção "GitHub activity" (`GITHUB_TOKEN`) | Dados de exemplo de `src/data/github.ts` |
| LeetCode GraphQL (não oficial) | Seção "Problem solving" (`leetcodeUsername` em `profile.ts`) | Dados de exemplo de `src/data/leetcode-sample.ts` |
| Resend | Envio do formulário de contato (`RESEND_API_KEY`) | `mailto:` com a mensagem preenchida |
| Vercel | Deploy | — |

## Fontes

Geist (texto e títulos) e Fira Code (labels, código, tags), carregadas com `next/font/google` em `src/app/layout.tsx`.
