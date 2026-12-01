<div align="center">
  <img src="src/frontend/public/logo/logo.png" alt="GUTOUR" width="160" />

  <h1>GUTOUR · Viagens Premium de Moto pela Europa</h1>

  <p>Site institucional de uma agência de mototurismo que organiza viagens em grupo para os principais eventos do motociclismo europeu.</p>

  <p>
    <a href="https://gutour.vercel.app"><strong>🌐 Ver site no ar</strong></a>
  </p>

  <p>
    <a href="https://github.com/vitorazevedop7/Gutour/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/vitorazevedop7/Gutour/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
    <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" />
    <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
    <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel" />
  </p>
</div>

![Página inicial](docs/screenshots/home.jpg)

## Sobre o projeto

A GUTOUR oferece roteiros de moto pela Europa com grupos de até 8 pilotos, tendo como ponto alto eventos como o **Red Bull Erzbergrodeo**, o **Red Bull Romaniacs**, o **MotoGP de Spielberg** e o **Motocross of Nations**. O site apresenta as viagens da temporada, o roteiro dia a dia de cada uma, o que está incluso, o investimento e um canal direto de contato pelo WhatsApp.

### Funcionalidades

- **Hero com vídeo em loop**, com fallback automático para imagem quando o navegador bloqueia o autoplay e respeito à preferência de _movimento reduzido_ do sistema.
- **Catálogo de viagens guiado por dados**: cards da home e páginas de detalhe são gerados a partir de um único arquivo ([`src/data/trips.ts`](src/frontend/src/data/trips.ts)).
- **Páginas de detalhe geradas estaticamente (SSG)** em `/viagens/[slug]`, com roteiro, inclusões, investimento e galeria.
- **Aviso de "em breve"** (`<dialog>` nativo e acessível) para viagens ainda sem página publicada.
- **SEO**: metadados por página, Open Graph/Twitter Cards, `sitemap.xml`, `robots.txt` e URLs canônicas.
- **Layout responsivo**, navegação por âncoras com rolagem suave e compensação do header fixo feita só com CSS.

| Viagens | Detalhe da viagem | Mobile |
| :-: | :-: | :-: |
| ![Viagens](docs/screenshots/viagens.jpg) | ![Detalhe](docs/screenshots/detalhe-viagem.jpg) | <img src="docs/screenshots/mobile.jpg" alt="Mobile" width="200" /> |

## Tecnologias

| Camada | Ferramentas |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Server Components, SSG) |
| UI | React 19, [Tailwind CSS 4](https://tailwindcss.com), [Lucide](https://lucide.dev) |
| Linguagem | TypeScript (modo `strict`) |
| Qualidade | ESLint (`eslint-config-next`), [Playwright](https://playwright.dev) (e2e), GitHub Actions |
| Infra | Vercel (hospedagem + Analytics) |

## Arquitetura

```
src/frontend/
├── public/                 # Imagens, logos e vídeo do hero
└── src/
    ├── app/
    │   ├── layout.tsx      # Layout raiz: fontes, metadados globais, botão de WhatsApp
    │   ├── page.tsx        # Home
    │   ├── viagens/[slug]/ # Página de detalhe (gerada para cada viagem do catálogo)
    │   ├── not-found.tsx   # Página 404
    │   ├── sitemap.ts      # sitemap.xml gerado a partir do catálogo
    │   └── robots.ts
    ├── components/         # Seções da home, card e página de detalhe
    ├── data/trips.ts       # Catálogo de viagens (fonte única de conteúdo)
    └── lib/                # Configurações do site e utilitários
```

**Decisões principais**

- **Conteúdo separado da apresentação.** As quatro páginas de viagem eram cópias quase idênticas de ~350 linhas cada. Agora existe um único componente de detalhe e o conteúdo fica em `data/trips.ts`. Adicionar uma viagem significa adicionar um objeto, sem criar uma página nova.
- **Server Components por padrão.** Só o que realmente precisa de JavaScript no navegador (vídeo do hero, header e o card com diálogo) é Client Component.
- **Rotas estáticas.** `generateStaticParams` + `dynamicParams = false` pré-renderizam todas as viagens no build e retornam 404 para qualquer slug desconhecido.

## Como rodar localmente

Pré-requisitos: **Node.js 20.9+** (versão recomendada em [`.nvmrc`](src/frontend/.nvmrc)) e npm.

```bash
git clone https://github.com/vitorazevedop7/Gutour.git
cd Gutour/src/frontend
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Testes end-to-end

Os testes em [`e2e/`](src/frontend/e2e) rodam com Playwright contra o build de produção, em viewport desktop e mobile. Eles cobrem a home (hero, altura do header, cards e links de WhatsApp), a navegação até cada viagem do catálogo, as âncoras de roteiro, a página 404, o `sitemap.xml` e o `robots.txt`. Os casos de viagem são gerados a partir de `data/trips.ts`, então uma viagem nova já entra nos testes automaticamente.

```bash
npx playwright install chromium   # apenas na primeira vez
npm run build
npm run test:e2e
```

### Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos do TypeScript |
| `npm run test:e2e` | Testes end-to-end com Playwright (rode `npm run build` antes) |

## Como adicionar uma viagem

1. Coloque as imagens em `src/frontend/public/images/`.
2. Adicione um objeto ao array `trips` em [`src/data/trips.ts`](src/frontend/src/data/trips.ts).
3. Sem o campo `details`, o card aparece na home com o aviso "em breve". Com `details`, a página `/viagens/<slug>` é gerada automaticamente e entra no `sitemap.xml`.

## Deploy

O deploy é feito na [Vercel](https://vercel.com) com **Root Directory** apontando para `src/frontend`. Cada push na `main` passa pelo workflow de CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)), que roda lint, typecheck, build e os testes end-to-end.

## Autor

Desenvolvido por **Vitor Azevedo** · [GitHub](https://github.com/vitorazevedop7)

> As imagens, vídeos e a marca GUTOUR pertencem aos seus respectivos proprietários.
