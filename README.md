# Portfólio · Felipe Andrade

Portfólio pessoal de desenvolvedor full stack, feito com **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4** e **Motion**.

🔗 **Site:** https://portifolio-six-chi-18.vercel.app

## Destaques

- **Projetos com filtro e detalhes:** filtro animado por categoria e janela com destaques, stack e links de cada projeto.
- **GitHub ao vivo:** repositórios recentes e linguagens vêm da API do GitHub, renderizados no servidor e guardados em cache (`"use cache"` + `cacheLife`).
- **Formulário de contato com API própria:** Route Handler em `/api/contact`, validação com Zod, proteção anti-spam (honeypot) e envio de e-mail pelo Resend.
- **Busca rápida (Ctrl + K):** paleta de comandos para navegar, abrir links e copiar o e-mail, tudo pelo teclado.
- **Animações e interações:** revelação ao rolar, brilho que segue o mouse, texto digitado e barra de progresso de leitura.
- **SEO e acessibilidade:** metadados, imagem Open Graph gerada no código, sitemap, robots, navegação por teclado e respeito a `prefers-reduced-motion`.
- **Performance:** página estática, imagens otimizadas com `next/image` e fontes servidas pelo próprio site.

## Estrutura

```text
src/
├── app/            # layout, página, API de contato, SEO (OG image, ícone, sitemap, robots)
├── components/     # seções e componentes interativos
├── data/           # conteúdo: projetos, tecnologias e dados pessoais
└── lib/github.ts   # busca e cache dos dados do GitHub
```

Para adicionar ou editar um projeto, basta mexer em `src/data/projects.ts`.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Variáveis de ambiente (opcionais)

Copie `.env.example` para `.env.local`:

| Variável | Para quê |
| --- | --- |
| `RESEND_API_KEY` | Envio de e-mails do formulário de contato ([resend.com](https://resend.com)) |
| `CONTACT_FROM` | Remetente dos e-mails (padrão: `onboarding@resend.dev`) |
| `GITHUB_TOKEN` | Aumenta o limite de requisições da API do GitHub |

Sem `RESEND_API_KEY`, o formulário mostra um link para enviar pelo e-mail do visitante.
