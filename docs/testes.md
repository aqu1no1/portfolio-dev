# Testes e comandos

## Scripts

| Comando | O que faz |
| --- | --- |
| `pnpm dev` | Servidor de desenvolvimento |
| `pnpm build` | Build de produção (também roda o TypeScript) |
| `pnpm start` | Serve o build standalone, como na imagem |
| `pnpm test` | Vitest uma vez |
| `pnpm test:watch` | Vitest em modo watch |
| `pnpm lint` | ESLint |
| `pnpm lint:fix` | ESLint corrigindo o que for automático |
| `pnpm typecheck` | Gera os tipos do Next e roda `tsc --noEmit` |
| `pnpm check` | Lint, typecheck, testes e build, em sequência |

## Testes (Vitest + jsdom)

| Arquivo | Cobre |
| --- | --- |
| `src/content/dictionary.test.ts` | Mesmas chaves em `en` e `pt`, nenhum texto vazio |
| `src/content/LanguageProvider.test.tsx` | Idioma padrão, troca para PT, `localStorage` e `<html lang>` |
| `src/lib/github.test.ts` | `parseGitHub`, `topLanguages`, `longestStreak` e erro de usuário inexistente |
| `src/lib/leetcode.test.ts` | Parse da resposta GraphQL, usuário inexistente, calendário inválido |
| `src/lib/heatmap.test.ts` | 52 semanas, níveis de cor, posição dos dias |
| `src/lib/building.test.ts` | Filtro dos repositórios ativos e itens do card "construindo" |
| `src/lib/with-sample.test.ts` | Novas tentativas no build, uso dos dados de exemplo e erro em produção |
| `src/lib/beecrowd.test.ts` | Leitura do JSON e URL do perfil |
| `src/lib/contact.test.ts` | Validação do formulário, assunto e link `mailto:` |
| `src/lib/rate-limit.test.ts`, `src/lib/contact-limit.test.ts` | Janela deslizante, limite por visitante, teto diário e máximo de chaves |
| `src/app/actions/contact.test.ts` | Campo invisível, limite de envios e campos inválidos na Server Action |
| `src/data/projects.test.ts` | Ids únicos, capa nos projetos em destaque, destaques em todos |

`server-only` é trocado por um módulo vazio no `vitest.config.mts`, então as funções de `lib/` podem ser
testadas direto.

## Antes de abrir um PR

```bash
pnpm check
```

Também vale abrir a home em EN e PT, `/setup` e uma rota inexistente (404), em desktop e em ~390px, e testar
com `prefers-reduced-motion` ligado.
