# Content — Maurício Aquino portfolio

All copy used in the site (design: home EN/PT, `/setup` and 404). UI strings (both languages) are in the dictionary table at the end;
structured content (projects, road, stack, work, etc.) is described per section. Anything in
`[brackets]` is a placeholder waiting for real content.

## Identity

- Name: **Maurício Aquino** (logo: `aquino.dev`)
- Full name (TCC): Mauricio Alves de Aquino
- From: São Paulo, SP (lived in São Bernardo do Campo). Lives in Cornélio Procópio, PR
- Email: `contato.aqu1no1dev@gmail.com`
- GitHub: https://github.com/aqu1no1
- LinkedIn: https://www.linkedin.com/in/mauricio-aquino-b426a9265/
- Résumé: `[resume.pdf]`

## Intro

- "Hi, I'm / Maurício Aquino." + lead line + story (`story` in the dictionary), buttons "See my work" / "Get in touch"
- Terminal card: `whoami` (photo `me.jpg`, name, role) and `cat about.json` (from, now, studying, semester,
  work, stack, languages — English level is advanced)

## Order of the home

Hero → Unect Jr. → G4tech → Projects → From the database to the screen → Technologies I use (+ setup card)
→ GitHub activity → Problem solving → The road so far → Technical Degree in Mechatronics → Now →
Recommendations → Contact (+ form) → footer.

## From the database to the screen

Three layers (`src/data/layers.ts`): Interface `<UI />` (React, React Native, Expo, Tailwind) · API & business
rules `/api` (NestJS, Node.js, TypeScript, Jest) · Database `SELECT *` (PostgreSQL, TypeORM, Prisma).

## Road

Six stops on a curve (`src/data/road.ts`): 2019 High school · 2020 Mechatronics · 2021 Hovercraft ·
2024 UTFPR · 2025 First jobs · 2026 Now (selected by default).

## Stack

Rows (`src/data/stack.ts`): Languages · Frontend · Backend · Databases · ORMs · Testing · Infra ·
At university (Java, C, C++) · Studying (.NET, Angular). Then the "Curious about my setup?" card → `/setup`.

## Projects

Four featured cards (Unect PR Assistant, Currency Converter, URL Shortener, Hovercraft) and a list (TEDI, Personal
portfolio). All text, bullets, tags and links are in `src/data/projects.ts`.

## GitHub activity

Contributions this year, public repos, longest streak, followers, contributions calendar, most used
languages and pinned repositories — from the GitHub GraphQL API (`GITHUB_TOKEN`), sample data otherwise.

## Now

Studying · building · reading · next up (`src/data/now.ts`), with an "updated" date. "Building" lists up to
three public repositories pushed to in the last 30 days (`src/lib/building.ts`); with none, the card is hidden.

## Setup page

Machines (Lenovo LOQ 15IRX9, desktop PC), editors, systems, terminal, tools and AI (`src/data/setup.ts`).

## Problem solving

Hidden (section and menu link) while both `leetcodeUsername` and `beecrowdId` are `null` in `src/data/profile.ts`.

- LeetCode: profile `https://leetcode.com/u/[username]/` — solved by difficulty, ranking, acceptance,
  max streak, main language, submission heatmap (last year), top topics. Fetched from the GraphQL API.
- beecrowd: profile `https://judge.beecrowd.com/en/profile/[id]` — solved, points, global / Brazil / UTFPR
  rank, languages, solved by category (Beginner, Ad-Hoc, Strings, Data Structures, Mathematics, Paradigms,
  Graph, SQL). Manual JSON for now.
- All numbers in the design are **sample data**.

## Unect Jr.

- Role: see `uRole` · Sep 2025 — present · part-time · hybrid · logo `unect.svg`
- Description: see `uDesc`
- Tags: NestJS, TypeScript, JavaScript, PostgreSQL, Docker, Jest
- Career path: Sep 2025 Backend Developer → 2027.1 Development Manager (next)
- What I do: `/api` API development · `/rules` Business rules · `/db` Database · `/team` Advising the team
- Events gallery (5 photos, lightbox): Londrina Júnior 2026.2 (2) and Idealize 2026.2, the junior enterprise awards event (3)

## G4tech

- Role: see `gRole` · Sep 2025 — present · part-time · on-site · logo `g4tech.svg`
- Description: see `gDesc`
- Tags: React, React Native, TypeScript, Node.js, NestJS, Tailwind, Jest, Vitest
- Career path: Sep 2025 Software Development Intern → May 2026 (promoted) Junior Full Stack Developer
- Areas: Web (React) · Mobile (React Native) · Backend (Node.js · APIs)
- Featured delivery: generative AI module, without the product name (`aiModule` in `src/data/work.ts`)

## Mechatronics

- Etec Lauro Gomes · São Bernardo do Campo, SP · 2020 – 2021
- Subjects: **Programming** (highlighted: where I chose software), Technical Drawing, Measurement and Control,
  Manufacturing Technology, Mechanical Materials Technology, Principles of Electronics, Mechatronic Automation,
  Electrical Installations and Controls, Computer Applications, Environmental and Occupational Safety
- Hands-on in the final project: PIC18F4550, C · mikroC, Brushless & ESCs, Bluetooth, Autodesk Inventor
- Quote (EN): "Mechatronics taught me to think in systems: every part has to talk to the others. Today I
  apply the same idea from the database to the screen."

## Recommendations

Grid with up to three cards, infinite marquee from four on. Each card: context tag, comment, initials/photo, name
(links to LinkedIn), role · company. Only real ones are listed — collect more (LinkedIn recommendations) and ask permission.

| Context | Name | Role |
| --- | --- | --- |
| work · G4tech | Guilherme Andriotti | Junior Developer · G4tech |
| work · G4tech | Henrique Godoy | Product Manager, Business Developer · G4tech |
| junior enterprise · Unect Jr. | Thiago Graciano | Front-end Advisor, incoming Management Manager (2027.1) · Unect Jr. |
| work · G4tech | Otávio Luiz Gonzaga | Junior Full Stack Developer · G4tech |
| university · Software Engineering | Vinicius Antonio de Oliveira | Junior Developer · BIP Brasil |

## Missing content

- [ ] Résumé PDF (then set `resume` in `src/data/profile.ts`)
- [ ] LeetCode username (`leetcodeUsername`); beecrowd profile ID (`beecrowdId`) and numbers (`src/data/beecrowd.json`)
- [ ] `GITHUB_TOKEN` on Vercel so the GitHub section shows real data
- [ ] `RESEND_API_KEY` (and a verified sender in `CONTACT_FROM_EMAIL`) so the form sends e-mails
- [ ] Link of the "Transparent One Dark" Zed theme (`src/data/setup.ts`, now pointing to the Zed extensions page)
- [ ] Review the PT translations written during the build for strings that were English-only in the design
      ("Now" cards, recommendations, setup page in EN, 404 in PT)

## Dictionary (UI strings)

All UI strings, in English and Portuguese, live in `src/content/dictionary.ts` (the test in
`src/content/dictionary.test.ts` checks that both languages have the same keys). Content strings use
`{ en, pt }` directly in the files under `src/data/`.
