# Configuração

## Requisitos

- Node.js 24 (ou 20.9+, mínimo do Next 16)
- pnpm 12 (a versão está no `packageManager` do `package.json`; `corepack enable` instala a certa)

## Ambiente

```bash
cp .env.example .env
```

| Variável | Obrigatória | Para que serve |
| --- | --- | --- |
| `GITHUB_TOKEN` | não | Token do GitHub para a seção "GitHub activity". Um token *fine-grained* sem permissões extras já lê dados públicos. Sem ele, a seção mostra dados de exemplo. |
| `RESEND_API_KEY` | não | Chave do [Resend](https://resend.com) para o formulário de contato. Sem ela, o formulário abre o app de e-mail. |
| `CONTACT_TO_EMAIL` | não | Quem recebe as mensagens. Padrão: `profile.email`. |
| `CONTACT_FROM_EMAIL` | não | Remetente. Precisa ser de um domínio verificado no Resend; o padrão `onboarding@resend.dev` só entrega para o e-mail da própria conta. |

Os tipos dessas variáveis estão em `src/types/env.d.ts`.

> Se o seu shell já exporta um `GITHUB_TOKEN` (por exemplo, o do `gh`), o `next build` local vai usá-lo e
> mostrar dados reais.

## Proteção do formulário

- 3 envios a cada 10 minutos por visitante e 30 a cada 24 horas no total (`src/lib/contact-limit.ts`).
- Um campo invisível descarta robôs simples, com a mesma resposta de sucesso.
- O visitante é identificado pelo cabeçalho `CF-Connecting-IP`, enviado pela Cloudflare. Sem ele, todos dividem o
  mesmo limite.
- A contagem fica em memória: zera ao reiniciar e vale para uma única instância.

## Cabeçalhos de segurança

O `next.config.ts` envia CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e
`Permissions-Policy` em todas as respostas. O teste da imagem na CI confere se eles existem.

- A CSP só aceita recursos do próprio site. Para usar imagem, script, fonte ou iframe externo, libere o domínio nela.
- `'unsafe-inline'` é necessário porque as páginas são estáticas e o Next.js injeta scripts sem nonce.
- `frame-ancestors` e `X-Frame-Options` aceitam o próprio site por causa do PDF do TCC, aberto em um iframe.

## Conteúdo

Tudo o que aparece na página é editável sem mexer em componentes:

| O quê | Arquivo |
| --- | --- |
| E-mail, redes, foto, currículo, usuários do GitHub/LeetCode/beecrowd | `src/data/profile.ts` |
| Projetos (`featured: true` vira card grande) | `src/data/projects.ts` |
| Tecnologias e ícones | `src/data/stack.ts` |
| Camadas "do banco até a tela" | `src/data/layers.ts` |
| Trajetória (ano, rótulo, texto e altura `y` na curva) | `src/data/road.ts` |
| "Agora" e data de atualização | `src/data/now.ts` |
| Setup (máquinas e ferramentas) | `src/data/setup.ts` |
| Descrições traduzidas dos repositórios fixados | `src/data/github.ts` |
| Unect Jr. e G4tech | `src/data/work.ts` |
| Fotos de eventos | `src/data/events.ts` + `public/images/unect-events/` |
| Mecatrônica e TCC | `src/data/mechatronics.ts` |
| Recomendações | `src/data/recommendations.ts` |
| beecrowd | `src/data/beecrowd.json` |
| Textos de interface (en/pt) | `src/content/dictionary.ts` |

- **Foto:** coloque `public/images/me.jpg` e defina `photo: "/images/me.jpg"` em `profile.ts` (aparece no terminal do hero).
- **Currículo:** coloque `public/resume.pdf` e defina `resume: "/resume.pdf"`.
- **LeetCode:** defina `leetcodeUsername`.

## Execução

```bash
pnpm dev      # http://localhost:3000
pnpm build    # build de produção
pnpm start    # serve o build standalone, como na imagem
```

## Deploy

Ver [Deploy na VPS](deploy.md).
