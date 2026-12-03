# Henrique Personal — Landing Page

**🔗 Site no ar:** [henrique-personal-landing.vercel.app](https://henrique-personal-landing.vercel.app/)

Landing page para um personal trainer, desenvolvida para um cliente real. O objetivo do site é apresentar o profissional, os planos de acompanhamento (online e presencial) e converter visitantes em contatos pelo WhatsApp.

## Funcionalidades

- **Página inicial** com hero, estatísticas, planos de acompanhamento e chamadas para ação
- **Página "Sobre"** (`/sobre`) contando a trajetória do profissional
- **Carrossel de imagens** com autoplay, pausa ao interagir e navegação por setas/indicadores
- **Botão flutuante de WhatsApp** com mensagens pré-preenchidas diferentes para cada plano
- **Layout responsivo** (mobile first)
- **Imagens otimizadas** com `next/image`

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, Server Components)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- ESLint
- Deploy na [Vercel](https://vercel.com)

## Decisões técnicas

- **Server Components por padrão**: só o carrossel usa `"use client"`, porque depende de estado e eventos do navegador. O resto da página é renderizado no servidor, reduzindo o JavaScript enviado ao cliente.
- **Configuração centralizada** em `lib/site.ts` (contatos, redes sociais e mensagens do WhatsApp), para que mudanças de conteúdo não exijam mexer nos componentes.
- **Componentes pequenos e reutilizáveis** (`SectionHeading`, `ButtonLink`, `CtaBanner`) em vez de repetir marcação entre páginas.
- **Ícones em SVG inline** (`components/icons.tsx`), sem dependência de biblioteca de ícones.

## Estrutura

```
app/
  page.tsx          # página inicial
  sobre/page.tsx    # página "Sobre"
  layout.tsx        # layout raiz (header, footer, fontes)
components/         # componentes de feature (carrossel, header, footer...)
  ui/               # primitivos reutilizáveis
lib/                # configuração do site e dados da galeria
public/images/      # fotos usadas no site
```

## Como rodar localmente

Pré-requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

Outros comandos:

```bash
npm run build       # build de produção
npm run type-check  # checagem de tipos
npm run lint        # lint
```
