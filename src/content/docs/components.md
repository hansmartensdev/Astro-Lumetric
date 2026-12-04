---
title: Components
description: Velocity's 70 components, the components page, and the theme's own parts.
group: The theme
order: 4
---

Astro Lumetric has Velocity's 70 components: 41 UI components, 10 patterns, 15 page sections and a few more. They're listed in `component-registry.json`, each with a description and an example, and `.agents/components.md` describes them for AI assistants.

The [components page](/components/) shows each one live, in the theme's colours and the chosen design, with its description and code. `showcase: false` in the settings leaves it out of the built site; `pnpm dev` still shows it. Its groups are in `src/lib/showcase.ts`.

The theme's own parts are in three folders:

- `src/components/site/`: the header, the phone menu, the footer, the logo, the hero, `Section`, `SectionHead`, `ProofTile`, the post and story cards, the gallery, the reading bar, the back-to-top button and the comments;
- `src/components/saas/`: the product's parts, `AppMock`, `HeroStrip`, `Bento`, `Plans` and `Faq` (see [Pages and words](/docs/pages-and-words/));
- `src/components/fx/`: the page's background, the pointer light, the covers, the table of contents, the announcement bar, the closing band, the counting numbers and the animations (see [Effects and animations](/docs/light/)).

Each explains itself at the top of its file.

Icons are [Lucide](https://lucide.dev/icons): `<Icon name="…" />` takes any name from there, and `src/components/ui/primitives/Icon/brand-icons.ts` adds a few brand marks such as `brand-astro`.
