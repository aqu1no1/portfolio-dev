# CI e releases

## Situação atual

- **CI:** o workflow `.github/workflows/ci.yml` roda em cada PR para a `main`, sem usar secrets.
  - `quality`: lint, sintaxe dos scripts shell, testes, build e typecheck. O typecheck vem depois do build
    porque usa os tipos gerados pelo Next.
  - `container-smoke`: gera a imagem do `Containerfile` e roda `scripts/smoke-test-image.sh`, que confere a
    home, `/setup`, a 404, o CSS e se o container roda sem root.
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

## Imagem

O `next.config.ts` usa `output: "standalone"` e o `Containerfile` copia só o necessário para rodar o
`server.js`. O token do GitHub entra no build como secret opcional (`github_token`) e não fica na imagem; sem
ele, a home é gerada com os dados de exemplo.

```bash
docker build -f Containerfile -t portfolio-dev:local .
CONTAINER_ENGINE=docker sh scripts/smoke-test-image.sh portfolio-dev:local
```

## Próximo passo

Workflow de deploy para a VPS, reaproveitando esta CI e a mesma imagem.
