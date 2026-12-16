<div align="center">

# Rafael Merlo — Portfólio

Portfólio pessoal e vitrine técnica desenvolvido com **Next.js 16 (Static Export)**, **React 19**, **TypeScript** e **Tailwind CSS v4**, com integração automatizada à API do GitHub e deploy contínuo via **GitHub Pages**.

[**Acessar site online ↗**](https://rafaelmm16.github.io/)

[![Deploy to GitHub Pages](https://github.com/rafaelmm16/rafaelmm16.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/rafaelmm16/rafaelmm16.github.io/actions/workflows/deploy.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=flat&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-F7DF1E?style=flat&logoColor=black)](./LICENSE)

[Funcionalidades](#funcionalidades) · [Stack Tecnológica](#stack-tecnológica) · [Arquitetura](#arquitetura-do-projeto) · [Execução Local](#execução-local) · [Deploy](#deploy-e-sincronização-automática)

</div>

---

## Funcionalidades

- **Static Export de alta performance:** build 100% estático (`output: 'export'`) com Next.js 16 App Router, otimizado para hospedagem no GitHub Pages.
- **Integração com GitHub:**
  - Grade dinâmica de projetos e repositórios públicos ([`src/data/github.tsx`](src/data/github.tsx)).
  - Calendário de contribuições (`react-github-calendar`).
  - Página dedicada de histórico de commits ([`/commits`](https://rafaelmm16.github.io/commits)) com busca, filtro por repositório e sincronização automatizada ([`src/data/commits.ts`](src/data/commits.ts)).
- **Internacionalização (PT-BR / EN):** alternância de idioma em tempo real via [`language-provider.tsx`](src/components/language-provider.tsx).
- **Tema Claro e Escuro:** suporte nativo a dark/light mode com persistência via `next-themes`.
- **Interface acessível e animada:** componentes baseados em Radix UI, ícones Lucide e microinterações com Motion e Magic UI.
- **SEO configurado:** geração estática de `sitemap.xml`, `robots.txt` e metadados completos.

---

## Stack Tecnológica

| Categoria | Tecnologias |
| :--- | :--- |
| **Core** | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [TypeScript 7](https://www.typescriptlang.org/) |
| **Estilização & UI** | [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Magic UI](https://magicui.design/), [Lucide React](https://lucide.dev/) |
| **Animações & Conteúdo** | [Motion](https://motion.dev/), `react-markdown`, `react-github-calendar`, `next-themes` |
| **Tooling & CI/CD** | [pnpm](https://pnpm.io/), [ESLint 10](https://eslint.org/), [GitHub Actions](https://github.com/features/actions), [GitHub Pages](https://pages.github.com/) |

---

## Arquitetura do Projeto

```plaintext
.
├── .github/
│   └── workflows/
│       └── deploy.yml                # Pipeline oficial de build e deploy (GitHub Pages)
├── public/                           # Assets estáticos, fotos e ícones
├── src/
│   ├── app/
│   │   ├── commits/
│   │   │   └── page.tsx              # Página do histórico público de commits (/commits)
│   │   ├── globals.css               # Estilos globais e tokens do Tailwind CSS v4
│   │   ├── layout.tsx                # Layout raiz, fontes, providers e metadados
│   │   ├── page.tsx                  # Página inicial do portfólio
│   │   ├── not-found.tsx             # Página 404 personalizada
│   │   ├── robots.ts                 # Geração do robots.txt
│   │   └── sitemap.ts                # Geração do sitemap.xml
│   ├── components/
│   │   ├── magicui/                  # Componentes de animação e dock
│   │   ├── section/                  # Seções do portfólio (experiências, certificados, contato)
│   │   ├── ui/                       # Primitivos de interface (Radix UI + CVA)
│   │   ├── commits-timeline.tsx      # Timeline interativa de commits
│   │   ├── github-calendar.tsx       # Bloco do calendário de contribuições
│   │   ├── github-projects-grid.tsx  # Grade de repositórios do GitHub
│   │   ├── language-provider.tsx     # Contexto de idioma (PT-BR / EN)
│   │   └── navbar.tsx                # Navegação flutuante (Dock)
│   ├── data/
│   │   ├── resume.tsx                # Fonte central de dados (bio, experiências, formação, skills)
│   │   ├── github.tsx                # Integração e curadoria de projetos do GitHub
│   │   └── commits.ts                # Coleta e normalização de commits públicos
│   └── lib/
│       └── utils.ts                  # Utilitários compartilhados
├── next.config.mjs                   # Configuração do Next.js (Static Export)
└── package.json
```

---

## Execução Local

### Pré-requisitos

- **Node.js** `22+` (LTS recomendado)
- **pnpm** `9+`

### Instalação e desenvolvimento

```bash
# 1. Clone o repositório
git clone https://github.com/rafaelmm16/rafaelmm16.github.io.git
cd rafaelmm16.github.io

# 2. Instale as dependências
pnpm install --frozen-lockfile

# 3. Inicie o servidor de desenvolvimento
pnpm dev
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000).

> **Dica (opcional):** ao rodar `pnpm build` localmente, você pode definir a variável de ambiente `GITHUB_TOKEN` (um Personal Access Token com permissão de leitura pública) para evitar o limite de requisições anônimas da API do GitHub.

### Scripts disponíveis

| Comando | Descrição |
| :--- | :--- |
| `pnpm dev` | Inicia o servidor local em modo desenvolvimento |
| `pnpm build` | Gera o build estático de produção na pasta `out/` |
| `pnpm start` | Inicia o servidor Next.js localmente |
| `pnpm lint` | Executa a verificação de lint com ESLint |

---

## Personalização

Os conteúdos do portfólio ficam centralizados na pasta `src/data/`:

- **[`src/data/resume.tsx`](src/data/resume.tsx):** informações pessoais, resumo profissional, experiências, formação acadêmica, certificações, habilidades e links de contato.
- **[`src/data/github.tsx`](src/data/github.tsx):** configuração da consulta e exibição dos repositórios públicos do GitHub.
- **[`src/data/commits.ts`](src/data/commits.ts):** coleta dos commits públicos exibidos na rota `/commits`.

---

## Deploy e Sincronização Automática

O build e a publicação são automatizados pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) usando as actions oficiais do GitHub Pages (`configure-pages`, `upload-pages-artifact` e `deploy-pages`), sem necessidade de branch `gh-pages`.

### Gatilhos configurados

- **Push na `main`:** publica imediatamente a cada alteração enviada para a branch principal.
- **Agendamento (`cron: '17 6,18 * * *'`):** reexecuta o build estático **a cada 12 horas** — às **03:17** e **15:17 (BRT)** — mantendo o histórico de commits e os projetos do GitHub atualizados.
- **Manual (`workflow_dispatch`):** permite disparar um novo deploy sob demanda pela aba *Actions*.

### Configuração no GitHub

1. Acesse **Settings → Pages** no repositório.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.

---

## Licença

Distribuído sob a licença **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

<div align="center">
  Desenvolvido por <a href="https://github.com/rafaelmm16">Rafael Merlo Mendes</a>
</div>
