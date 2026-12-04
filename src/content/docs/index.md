---
title: Getting started
description: What Astro Lumetric is, what you need, and how to get it running on your computer.
group: Start
order: 1
---

Astro Lumetric is a free theme for Astro 7: a ready-made website for a software product. It has a homepage, a pricing page, customer stories, docs, a blog, About, Contact, a sign-in page and a privacy page, in one of four languages. It comes in two designs, `stage` and `grid`, each in light and dark mode with one lime accent. You put your product's name in place of "Astro Lumetric" and change the text.

The demo's product, Lumetric, is made up: product analytics without cookies, with funnels, cohorts, paths and live visitors. Its companies, people, quotes, prices and figures are examples. The demo runs at [astro-lumetric.vercel.app](https://astro-lumetric.vercel.app).

Astro Lumetric started as a copy of Astro Flightdeck, Hans Martens's theme for a software product, which is built on Astro Rocket and on [Velocity](https://github.com/southwellmedia/velocity) by Southwell Media. From Velocity it has 70 components, a strict Content Security Policy, light and dark mode, search with Pagefind, forms with Astro Actions, share images made at build time, structured data and a sitemap.

## What you need

- Node 22.23.4 or later
- pnpm 10

## Install

```bash
git clone https://github.com/hansmartensdev/Astro-Lumetric.git my-site
cd my-site
pnpm install
cp .env.example .env
pnpm dev
```

The site opens at `http://localhost:4321`.

## Commands

| Command | What it does |
|---------|--------------|
| `pnpm dev` | Dev server at http://localhost:4321 |
| `pnpm build` | Production build, with the Pagefind search index |
| `pnpm preview` | Serves the build. Search only works here and after deploying |
| `pnpm lint` | ESLint |
| `pnpm check` | Astro and TypeScript diagnostics |
| `pnpm test` | Unit tests |
| `pnpm test:e2e` | End-to-end and accessibility tests, after a build |
| `pnpm validate` | Lint, check, unit tests, build and the agent-ready check |

## Where to go next

1. [Settings](/docs/settings/): the theme's switches, the design and sign-in.
2. [Name, links and menu](/docs/site-details/): your product's name, email and profiles.
3. [Designs and colours](/docs/look/): the two designs, the lime accent, the fonts and your own logo.
4. [Pages and words](/docs/pages-and-words/): where every word on the pages is, and what in the demo is an example.
