# CI e releases

## Situação atual

- **Não há workflow de CI** no repositório (`.github/workflows` não existe). As validações rodam localmente
  (ver [Testes e comandos](testes.md)).
- **Deploy:** Vercel, integrado ao GitHub. Cada push na `main` gera um deploy de produção e cada branch/PR
  gera um *preview*.
- **Cache de dados:** a home é estática com `revalidate` de 6 horas; GitHub e LeetCode são buscados de novo
  em segundo plano depois desse tempo, sem precisar de um novo deploy.

## Branches e commits

- Partir sempre da `main` atualizada e abrir PR para ela.
- Commits em [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`,
  `refactor:`, `test:`...).

## Versionamento

O site não publica releases nem tags; a versão em produção é o último commit da `main` publicado pela
Vercel. O campo `version` do `package.json` não é usado.

## Próximo passo sugerido

Um workflow do GitHub Actions rodando `npm ci`, `npm run lint`, `npm run typecheck`, `npm test` e
`npm run build` em cada PR.
