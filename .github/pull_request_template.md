# Pull Request

## 📌 Descrição

<!-- Descreva claramente o que esta PR faz. -->

---

## 🏷 Tipo de PR

- [ ] 🐛 Bugfix
- [ ] ✨ Feature
- [ ] ♻️ Refactor
- [ ] ⚡ Performance
- [ ] 🧪 Testes
- [ ] 📚 Documentação
- [ ] 🔧 Chore
- [ ] 🚨 Hotfix

---

## 🔗 Links relacionados

- Issue:
- Preview ou design:

---

## 🧠 Contexto

<!-- Qual problema esta PR resolve? Por que esta abordagem? -->

---

## 📋 Checklist

### Código

- [ ] Segue a estrutura do projeto (`app/`, `components/`, `content/`, `data/`, `lib/`)
- [ ] Imports com o alias `@/`, sem `../`
- [ ] JSDoc nos componentes novos (resumo, comportamento e `@example`)
- [ ] Sem `console.log`, código comentado ou dependência desnecessária

### Next.js

- [ ] Server Components por padrão; `"use client"` só onde há estado, efeito ou evento
- [ ] Busca de dados no servidor, em `lib/` com `server-only`, e `revalidate` definido
- [ ] Server Actions validam a entrada e tratam erros
- [ ] Imagens com `next/image`, com `alt` e `sizes` adequados
- [ ] `metadata`, `sitemap.ts` e `robots.ts` atualizados, se a mudança cria ou altera rotas
- [ ] Sem erro de hidratação no console do navegador

### Conteúdo e interface

- [ ] Textos em `en` e `pt` no `src/content/dictionary.ts`
- [ ] Conferi em desktop e em ~390px
- [ ] HTML semântico, navegação por teclado e foco visível
- [ ] Animações respeitam `prefers-reduced-motion`

### Qualidade

- [ ] `npm run lint`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] `npm run typecheck`
- [ ] Adicionei ou atualizei os testes da mudança
- [ ] Não marquei verificações que não rodei; registrei em Evidências o que ficou só para a CI

### Segurança e configuração (se aplicável)

- [ ] Nenhum segredo no código, nos logs ou em variáveis `NEXT_PUBLIC_*`
- [ ] Variáveis novas em `.env.example`, `src/types/env.d.ts` e `docs/configuracao.md`
- [ ] `docs/` e `README.md` atualizados

---

## 📸 Evidências (se aplicável)

<!-- Prints ou vídeos antes/depois, e a saída resumida dos testes. -->

| Antes | Depois |
| ----- | ------ |
|       |        |

---

## 🚀 Observações adicionais

<!-- Limitações, decisões pendentes ou passos pós-merge. -->
