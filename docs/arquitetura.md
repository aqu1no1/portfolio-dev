# Arquitetura

## Estrutura

```
public/images/            logos, fotos do hovercraft, fotos de eventos da Unect
src/
  app/
    layout.tsx            fontes, metadata, LanguageProvider e o céu estrelado
    page.tsx              home: Navbar + seções + Footer
    setup/page.tsx        página "Meu setup"
    not-found.tsx         404 com o buraco negro
    actions/contact.ts    Server Action do formulário (Resend)
    opengraph-image.tsx, sitemap.ts, robots.ts
  components/
    layout/               Navbar, SubNav, Footer, Logo, LanguageSwitcher
    sections/             uma seção da home por arquivo
    github/               GitHubPanel (cliente)
    problem-solving/      abas, LeetCode, beecrowd, heatmap
    projects/             ProjectModal, ProjectCover, ProjectLinks, StackTags, TccModal
    contact/              ContactForm
    not-found/            RequestLine (rota pedida)
    ui/                   Section, SectionHeader, Reveal, CareerPath, ProfileLink, Tag, TechIcon, BlackHole, Starfield, Dialog, Gallery, Lightbox, Marquee, icons
  content/                dictionary.ts (en/pt) e LanguageProvider
  data/                   todo o conteúdo exibido (projetos, stack, trajetória, setup, "agora"...)
  lib/                    github, leetcode, beecrowd, heatmap, contact, contact-limit, rate-limit (funções puras + fetch no servidor)
  types/                  tipos de conteúdo, projeto, mídia e variáveis de ambiente
```

## Home, de cima para baixo

| Seção | Componente | Dados |
| --- | --- | --- |
| Navbar | `layout/Navbar.tsx` | links fixos |
| Hero + terminal | `sections/Intro.tsx` | `profile.ts`, dicionário |
| Unect Jr. | `sections/Unect.tsx` | `work.ts`, `events.ts` |
| G4tech | `sections/G4tech.tsx` | `work.ts` |
| Projetos | `sections/Projects.tsx` | `projects.ts` (`featured` = card grande; todos abrem o `ProjectModal`) |
| Do banco até a tela | `sections/Layers.tsx` | `layers.ts` |
| Tecnologias + card do setup | `sections/Stack.tsx` | `stack.ts` |
| Atividade no GitHub | `sections/GitHubActivity.tsx` → `github/GitHubPanel.tsx` | `lib/github.ts`, `data/github.ts` |
| Resolução de problemas | `sections/ProblemSolving.tsx` | `lib/leetcode.ts`, `lib/beecrowd.ts` |
| Trajetória | `sections/Road.tsx` | `road.ts` |
| Técnico em Mecatrônica + TCC | `sections/Mechatronics.tsx` | `mechatronics.ts` |
| Agora | `sections/Now.tsx` | `now.ts`, `lib/building.ts` |
| Recomendações (marquee) | `sections/Recommendations.tsx` | `recommendations.ts` |
| Contato + formulário | `sections/Contact.tsx`, `contact/ContactForm.tsx` | `profile.ts`, `lib/contact.ts` |
| Rodapé | `layout/Footer.tsx` | — |

## Server e Client Components

- Por padrão, tudo é Server Component. `GitHubActivity` e `ProblemSolving` são assíncronos e buscam os dados
  no servidor; a página usa `revalidate = 21600` (6h).
- `"use client"` só onde há estado ou animação: Navbar, LanguageSwitcher, Projects, Layers, Road, Unect,
  Mechatronics, Recommendations, GitHubPanel, abas do LeetCode, ContactForm, RequestLine.
- `T` e `L` (do `LanguageProvider`) são componentes cliente que podem ser usados dentro de Server Components
  para mostrar textos traduzidos.

## Idioma

`LanguageProvider` guarda `en | pt` num store externo (`useSyncExternalStore`) persistido em
`localStorage["lang"]` e atualiza `<html lang>`. Textos de interface ficam em `src/content/dictionary.ts`;
textos de conteúdo usam `{ en, pt }` direto nos arquivos de `src/data/`. Não há rotas por idioma.

## Dados externos

- **GitHub** (`lib/github.ts`): uma consulta GraphQL traz seguidores, repositórios públicos, calendário de
  contribuições, repositórios fixados e linguagens. `parseGitHub`, `topLanguages` e `longestStreak` são
  funções puras e testadas. Sem `GITHUB_TOKEN`, retorna `githubSample`. As descrições dos repositórios fixados
  podem ser traduzidas em `pinnedDescriptions` (`data/github.ts`).
- **LeetCode** (`lib/leetcode.ts`): igual ao GitHub, com amostra quando não há `leetcodeUsername`.
- **beecrowd** (`lib/beecrowd.ts`): lê `data/beecrowd.json`.
- No build, cada busca é tentada até 3 vezes antes de cair nos dados de exemplo; em desenvolvimento, uma vez. Em
  produção o erro sobe e o Next mantém a última versão boa do cache.
- Buscas `GET` precisam de `signal`: sem ele, o Next reaproveita a resposta com falha e a nova tentativa não acontece.

## Formulário de contato

`ContactForm` usa `useActionState` com a Server Action `sendContact`:

1. `parseContact` valida nome, e-mail e mensagem (mín. 10 caracteres). Com erro, devolve os campos para o
   formulário não perder o que foi digitado.
2. Sem `RESEND_API_KEY`, devolve um link `mailto:` e o cliente abre o app de e-mail.
3. Com a chave, faz `POST https://api.resend.com/emails` com `reply_to` do visitante.

## Animações

`Reveal` (Framer Motion) faz os blocos subirem ao entrar na tela; classes CSS em `globals.css` cuidam do
resto (subida do nome, cursor piscando, estrelas, pacote descendo pelas camadas, marquee, brilho do buraco
negro). Com `prefers-reduced-motion`, todas as animações são desligadas e o conteúdo aparece direto.
