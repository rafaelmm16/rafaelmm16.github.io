# 🚀 Rafael Merlo — Portfólio

[![Deploy to GitHub Pages](https://github.com/rafaelmm16/rafaelmm16.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/rafaelmm16/rafaelmm16.github.io/actions/workflows/deploy.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178c6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Portfólio moderno, responsivo e interativo, desenvolvido com Next.js 16 (Turbopack + Static Export) e hospedado gratuitamente no GitHub Pages.

🔗 **Acesse online:** [rafaelmm16.github.io](https://rafaelmm16.github.io/)

---

## ✨ Principais Funcionalidades

- **⚡ Performance & Static Export:** Desenvolvido em Next.js 16 com Turbopack gerando build 100% estático (`output: 'export'`), ideal para o GitHub Pages.
- **🎨 Design Moderno & Acessível:** Interface limpa construída com Tailwind CSS v4, componentes Radix UI e ícones Lucide.
- **🌓 Suporte a Dark/Light Mode:** Alternância suave de temas claro e escuro persistida via `next-themes`.
- **✨ Microinterações & Animações:** Efeitos e transições fluidas criadas com Motion e Magic UI.
- **📊 Histórico de Commits Automatizado:** Página dedicada (`/commits`) exibindo os commits públicos do perfil do GitHub com busca, filtro por repositório e sincronização diária automática via GitHub Actions.
- **🚀 CI/CD Automatizado:** Pipeline no GitHub Actions que compila e publica automaticamente a branch `main` e executa uma rotina diária (`cron`) no GitHub Pages.

---

## 🛠️ Tecnologias Utilizadas

- **Core:** [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/), `@tailwindcss/typography`, `tw-animate-css`
- **Componentes:** [Radix UI](https://www.radix-ui.com/), [Magic UI](https://magicui.design/), [Lucide React](https://lucide.dev/)
- **Animações:** [Motion](https://motion.dev/)
- **Markdown:** `react-markdown`
- **Gerenciador de Pacotes:** [pnpm](https://pnpm.io/)
- **Deploy:** [GitHub Pages](https://pages.github.com/) & [GitHub Actions](https://github.com/features/actions)

---

## 📂 Estrutura do Projeto

```plaintext
├── .github/
│   └── workflows/
│       └── deploy.yml          # Pipeline de build e deploy no GitHub Pages
├── public/                      # Imagens estáticas, logos e assets
├── src/
│   ├── app/
│   │   ├── globals.css         # Configurações do Tailwind CSS v4 e temas
│   │   ├── layout.tsx          # Layout raiz da aplicação
│   │   └── page.tsx            # Página inicial (Portfólio)
│   ├── components/             # Componentes de UI e blocos reutilizáveis
│   ├── data/
│   │   └── resume.tsx          # Fonte única de dados do portfólio (experiências, projetos, etc.)
│   └── lib/                    # Funções utilitárias (cn, etc.)
├── next.config.mjs             # Configurações do Next.js (Static Export)
└── package.json
```

---

## 💻 Como Executar Localmente

### Pré-requisitos

- **Node.js** >= 20.9.0
- **pnpm** (recomendado) ou **npm** / **yarn**

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/rafaelmm16/rafaelmm16.github.io.git
   cd rafaelmm16.github.io
   ```

2. **Instale as dependências:**
   ```bash
   pnpm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   pnpm dev
   ```

4. **Acesse no navegador:**
   - Portfólio: [http://localhost:3000](http://localhost:3000)

---

## ✏️ Como Personalizar os Dados

### Dados do Portfólio

Todas as informações pessoais, experiências, formações acadêmicas, habilidades, projetos e links de redes sociais estão centralizadas em um único arquivo:
- [src/data/resume.tsx](src/data/resume.tsx)

Basta editar as propriedades do objeto `DATA` para refletir suas informações. As mudanças serão refletidas automaticamente no site.

---

## 🏗️ Build e Deploy

Para gerar o build de produção estático localmente:

```bash
pnpm build
```

Os arquivos estáticos otimizados serão gerados na pasta `/out`.

### Deploy Contínuo (GitHub Pages)

O deploy é acionado automaticamente a cada `push` na branch `main` pelo workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

Para configurar no repositório do GitHub:
1. Acesse **Settings** > **Pages** no repositório.
2. Em **Build and deployment** > **Source**, selecione **Deploy from a branch**.
3. Selecione a branch `gh-pages` e a pasta `/ (root)`.

---

## 📄 Licença

Este projeto está sob a licença [MIT](./LICENSE). Sinta-se à vontade para utilizá-lo como base para seu próprio portfólio!

---

Desenvolvido por [Rafael Merlo](https://github.com/rafaelmm16).
