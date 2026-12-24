<div align="center">
  <img src="docs/assets/icon.svg" width="110" alt="Ícone do projeto" />

  # aquino.dev — Web

  Portfólio pessoal de Maurício Aquino: trajetória, experiência, projetos e contato, em inglês e português.
</div>

## Sobre

Site de página única com as experiências na Unect Jr. e na G4tech, os projetos, as tecnologias, a trajetória e um formulário de contato, além das páginas **/setup** e **404**. Os números do **GitHub** (API GraphQL) e do **LeetCode** são buscados no servidor com cache de 6 horas, os do **beecrowd** vêm de um JSON manual, e o formulário envia e-mails pelo **Resend** com uma Server Action.

**Tecnologias:** `TypeScript` · `React` · `Next.js` · `Tailwind CSS` · `HeroUI` · `Framer Motion` · `Vitest`

## Demonstração

<div align="center">
  <img src="docs/assets/demo.gif" width="680" alt="Demonstração da aplicação" />
</div>

## Como executar

```bash
cp .env.example .env
corepack enable
pnpm install
pnpm dev
```

O site abre em `http://localhost:3000`. Todas as variáveis do `.env` são opcionais: sem elas, as seções usam dados de exemplo e o formulário abre o app de e-mail.

## Documentação

| Página | O que tem |
| --- | --- |
| [Stack](docs/stack.md) | Bibliotecas, versões e funções |
| [Arquitetura](docs/arquitetura.md) | Estrutura, componentes, estado e navegação |
| [Configuração](docs/configuracao.md) | Ambiente, APIs e execução |
| [Testes e comandos](docs/testes.md) | Testes, scripts e validações |
| [CI e releases](docs/CI.md) | Automação, builds e versionamento |
| [Deploy na VPS](docs/deploy.md) | Preparação do servidor, publicação e volta de versão |
| [Telas e fluxos](docs/diagramas/telas-e-fluxos.md) | Navegação e jornadas principais |
| [Conteúdo](docs/content.md) | Textos, dados e o que ainda falta preencher |

## Referências

- [React — Documentação](https://react.dev/learn)
- [Next.js — Documentação](https://nextjs.org/docs)
- [Tailwind CSS — Documentação](https://tailwindcss.com/docs)
- [HeroUI — Documentação](https://heroui.com/docs)
