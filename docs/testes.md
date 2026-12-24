# Testes e comandos

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (também roda o TypeScript) |
| `npm run start` | Serve o build |
| `npm test` | Vitest uma vez |
| `npm run test:watch` | Vitest em modo watch |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Testes (Vitest + jsdom)

| Arquivo | Cobre |
| --- | --- |
| `src/content/dictionary.test.ts` | Mesmas chaves em `en` e `pt`, nenhum texto vazio |
| `src/content/LanguageProvider.test.tsx` | Idioma padrão, troca para PT, `localStorage` e `<html lang>` |
| `src/lib/github.test.ts` | `parseGitHub`, `topLanguages`, `longestStreak` e erro de usuário inexistente |
| `src/lib/leetcode.test.ts` | Parse da resposta GraphQL, usuário inexistente, calendário inválido |
| `src/lib/heatmap.test.ts` | 52 semanas, níveis de cor, posição dos dias |
| `src/lib/beecrowd.test.ts` | Leitura do JSON e URL do perfil |
| `src/lib/contact.test.ts` | Validação do formulário, assunto e link `mailto:` |
| `src/data/projects.test.ts` | Ids únicos, capa nos projetos em destaque, destaques em todos |

`server-only` é trocado por um módulo vazio no `vitest.config.mts`, então as funções de `lib/` podem ser
testadas direto.

## Antes de abrir um PR

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

Também vale abrir a home em EN e PT, `/setup` e uma rota inexistente (404), em desktop e em ~390px, e testar
com `prefers-reduced-motion` ligado.
