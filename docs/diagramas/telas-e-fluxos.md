# Telas e fluxos

## Rotas

| Rota | Tela |
| --- | --- |
| `/` | Home (todas as seções) |
| `/setup` | Meu setup |
| qualquer outra | 404 "horizonte de eventos" |

## Navegação

```mermaid
flowchart LR
  Home["/ (home)"] -->|navbar: âncoras| Secoes["#unect · #projects · #stack · #problem-solving · #road · #recommendations · #contact"]
  Home -->|navbar 'setup', card 'See my setup', rodapé| Setup["/setup"]
  Setup -->|'voltar ao início' ou logo| Home
  NotFound["404"] -->|'Escape to home'| Home
  NotFound -->|'See projects'| Projetos["/#projects"]
  Home -->|links externos| Externos["GitHub · LinkedIn · repositórios · PDF do TCC"]
```

## Seções da home

```mermaid
flowchart TD
  A[Hero + terminal] --> B[Unect Jr.] --> C[G4tech] --> D[Projetos]
  D --> E[Do banco até a tela] --> F[Tecnologias + card do setup] --> G[Atividade no GitHub]
  G --> H[Resolução de problemas] --> I[Trajetória] --> J[Técnico em Mecatrônica]
  J --> K[Agora] --> L[Recomendações] --> M[Contato + formulário]
```

## Jornadas

### Trocar o idioma

```mermaid
sequenceDiagram
  actor V as Visitante
  participant N as Navbar (PT | EN)
  participant P as LanguageProvider
  V->>N: clica em PT
  N->>P: setLang("pt")
  P->>P: salva em localStorage e muda html lang
  P-->>V: todos os textos trocam sem recarregar
```

### Enviar uma mensagem

```mermaid
sequenceDiagram
  actor V as Visitante
  participant F as ContactForm
  participant A as sendContact (Server Action)
  participant R as Resend
  V->>F: escolhe o assunto, preenche e envia
  F->>A: FormData
  A->>A: campo invisível, parseContact
  alt campo invisível preenchido
    A-->>F: sent, sem enviar nada
  else campos inválidos
    A-->>F: invalid + campos digitados
    F-->>V: mensagens de erro embaixo dos campos
  else sem RESEND_API_KEY
    A-->>F: unconfigured + mailto
    F-->>V: abre o app de e-mail com a mensagem
  else limite atingido
    A-->>F: limited + campos digitados
    F-->>V: pede para tentar mais tarde
  else enviado
    A->>R: POST /emails
    R-->>A: 200
    A-->>F: sent
    F-->>V: "Mensagem enviada"
  end
```

### Explorar conteúdos interativos

- **Camadas:** passar o mouse (ou focar) num card ou plano levanta aquela camada.
- **Trajetória:** clicar numa parada da curva, ou usar ← →, troca o card de baixo.
- **Resolução de problemas:** abas LeetCode | beecrowd.
- **Unect Jr.:** clicar numa foto abre o lightbox com anterior/próxima.
- **Mecatrônica:** "Open preview" abre o modal do TCC com galeria e links.
- **Recomendações:** marquee infinito que pausa com o mouse ou o foco.
