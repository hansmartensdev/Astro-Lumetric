# Agent Guide

Instructions for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this project.

This project is Astro Lumetric, a theme by Hans Martens: a ready-made website for a software product (SaaS), in two designs. It started from Astro Flightdeck, Hans's other SaaS theme, which is built on Astro Rocket and on [Velocity](https://github.com/southwellmedia/velocity) by Southwell Media. Read and follow @.agents/velocity.md before changing code: Velocity's rules apply here too.

Don't run `create-velocity-astro upgrade` on this project: it would replace files the theme has changed.

Step-by-step skills for common tasks are in `.agents/skills/`: `velocity-start-site` (set up or rebuild the whole site from a brief), `velocity-add-page`, `velocity-add-component`, `velocity-add-content`, `velocity-add-locale`, `velocity-connect-forms` and `velocity-rebrand`. If your tool doesn't load skills automatically, read the matching `SKILL.md` before starting the task.

## Project notes

### Working with Hans

- When you give Hans a choice, write each option's name large on its own picture and use the same name in your message, so he knows which picture is which choice. Never call options A, B or C.
- Before you show Hans anything, compare it on screen with the theme or page it has to match.
- Tell Hans about every change he'll see before he sees it, including one that's part of an agreed plan, so he doesn't take it for a mistake.

### What the site is

- The demo is the website of a made-up product, "Lumetric": product analytics without cookies (funnels, cohorts, paths, live visitors, a weekly email). Its companies (Northfold, Quaybridge, Larkspur, Tessellate, Fenwick & Row, Halcyra), people, quotes, prices and figures are examples, and the README says so. A user puts their own name in `site.config.ts` and changes the text. Demo text states plain facts about the product; it doesn't sell the theme. Keep it that way.
- It's its own design, in the mood of saas.deployvelocity.com, not a copy of it and not a recoloured Flightdeck. Don't bring Flightdeck's blue hero, zebra or status panel back.
- The theme's own pages are the homepage (`src/views/HomeView.astro`, copy under `home`), Pricing (`src/views/PricingView.astro`, copy under `pricingPage` and `plans`) and Sign in (`src/views/LoginView.astro`, copy under `login`). Their parts are in `src/components/saas/`: `AppMock` (the dashboard under the Stage hero, drawn in HTML and CSS), `HeroStrip` (the bar chart under the Grid hero), `Bento` (the six features, each with a small picture; words under `home.features.items` and `bento`), `Plans` (the three plans, and on Pricing the Monthly / Yearly switch) and `Faq` (the questions, with their structured data).

### Settings

- The theme's switches are in `src/config/theme.config.mjs`: `language`, `design`, `color`, `colorSwitch`, `signIn`, `signUp`, `projects`, `docs`, `docsGroups`, `showcase`, `motion`, `readingProgress`, `backToTop`, `newsletter`, `comments` and `announcement`. It's plain JavaScript because `astro.config.mjs` reads it through `nav.config.ts`; keep it that way.
- A setting that turns a page off removes its route from `routes` in `nav.config.ts`, its menu and footer links, and its pages build nothing (`getStaticPaths` returns `[]`). Follow the same pattern for a new switch, and never call `localizeRoute` for a route that may be off without checking the setting first.

### The two designs

- `design` is `'stage'` (the default) or `'grid'`: the same pages, words and colours, drawn two ways. `BaseLayout` puts it on `<html data-design>`; shared rules and each design's own (`[data-design="grid"]`) are in `src/styles/theme.css`, and a component that differs reads `settings.design` and renders its own markup for each (`RocketHero`, `HomeView`, `Bento`, `ClosingCta`, `LoginView`).
- Stage: a centred hero over a soft glow in the accent, the dashboard (`AppMock`) under the homepage's heading, rounded cards, Inter Tight.
- Grid: the page ruled into four columns by fine fixed lines (`body::before`, `--grid-w`), a large left-aligned heading, figures beside the buttons and a bar chart (`HeroStrip`) under the homepage's hero, sections numbered on a rule (the CSS counter `rk-section`), square cards that share their borders, Space Grotesk.
- `astro.config.mjs` loads only the chosen design's font (and JetBrains Mono for both), so the dev server must be restarted after changing `design`.
- Every change has to work in both designs, in light and dark mode, on a desktop and a phone. When you show Hans a change, show both designs, each picture labelled with its name.

### Colour, logo and favicon

- Near-black in dark mode, near-white in light mode, and one accent, chosen with `color` in `theme.config.mjs`: `'lime'` (the default, `src/styles/themes/lime.css`, which also holds the greys and the whole scheme) or `'violet'` (Astro Aurora's violet as on Astro Rocket, `violet.css`). `BaseLayout` puts it on `<html data-color>`; `violet.css` loads after `lime.css` and changes only the accent under `[data-color=…]`, in dark mode and in dark islands too (`[data-color=…].dark, [data-color=…] .dark`). `colorSwitch` adds two dots in the footer (`src/components/site/ColorSwitch.astro`, after Astro Rocket's) for a visitor to try them: the choice goes on `<html data-color>`, the browser keeps it as `color` in localStorage, the layout's theme script reads it before the page is drawn, and the privacy pages say so when the switch is on. The favicon and the share images stay in `color`.
- The tokens keep the name `lime` for every accent. `--lime` is a fill (buttons, badges, bars, dots) with `--on-lime` text on it in both modes (dark on the lime, white on the violet); `--lime-ink` is the accent for text and thin lines, kept at 4.5:1 (a deeper shade on the light page; the lime itself in dark mode, the lighter violet 400 there); `--lime-bright` is the accent on the always-dark covers (`ProjectCover`; the lighter violet there); `.text-lime` uses `--lime-ink`. The brand scale maps onto the same accent for Velocity's components. Use these tokens; don't write a colour into a component, and don't use `--lime` for text: on the violet it's too dark on black, so text in the accent is `--lime-ink` (or `--lime-bright` on a cover).
- To change an accent, change it in its colour file and its hex in `src/config/colors.mjs` (`accents`: the favicon, `theme-color` and the share images, which follow `color`), and measure the contrast again. A fourth accent needs a file like `violet.css`, an entry in `accents`, and the name in the type of `color`.
- `dark rk-dark-scope` makes a dark island on any page (the dashboard, the Stage closing band).
- With `branding.logo.letter: true` in `site.config.ts`, the logo is the first letter of `name` in a badge (`src/components/site/Monogram.astro`), and `integrations/favicon.mjs` writes `favicon.svg` with the same letter and colour when the site builds. While `name` is still the theme's own, "Astro Lumetric", the badge and the favicon show Lucide's `chart-no-axes-column` instead (`THEME_ICON` in `src/config/brand-mark.mjs`). With `false`, the logo is the user's SVG files in `src/assets/branding/` and the favicon is their own `public/favicon.svg`.

### Languages

- A site has one language, `settings.language`; `src/i18n/locales.mjs` reads it. The words are in `src/i18n/translations/<language>.ts`, and the privacy page's text in `src/i18n/privacy/<language>.astro`. A new key goes in all four files (en, es, fr, nl); `nl.ts` also carries the strings of Velocity's `ui.ts`, which only translates en, es and fr.
- The product is named, not "we": "Lumetric counts visits without cookies". Where a person answers (the contact page) the site speaks as one person: "Get in touch", never "we" or "us", in every language.
- A site's pages are built at the English paths (`/pricing/`, `/about/`, `/login/`) in every language: `nav.config.ts` drops the site's own language from each route's `slugs`. The slugs apply only with several languages listed in `locales.mjs`.
- Posts and customer stories are read from the folder for the language (`src/content/blog/<language>/`, `src/content/projects/<language>/`). The demo's content is English only.

### Pages

- Every page opens with `RocketHero` (`src/components/site/RocketHero.astro`), in the page's own colours, drawn for the design: centred over a lime glow in Stage, left-aligned on the rules in Grid (its `row` slot holds the Grid homepage's figures). A blog post and a customer story have no hero: they're built as a post (`src/layouts/BlogLayout.astro`, `src/views/ProjectView.astro`), with the breadcrumbs and the cover or gallery at the top.
- Below the hero, a page is built from the shared parts: `Section`, `SectionHead` (the label, the heading with an optional grey second half, `soft`, and a line), `ProofTile` and Velocity's `Card` with `data-spot`. One width: `max-w-6xl`, the ruled column in Grid. Don't give a page its own section styles, widths or cards.
- Cards (`data-spot`) are the card colour with a fine border: rounded in Stage, square and see-through over the rules in Grid; a card inside a card takes the second background (`--rk-alt`). Nothing moves or glows behind the sections.
- The closing band (`ClosingCta`): in Stage a near-black card with a lime glow at its foot, the same in both modes, everything centred; in Grid a ruled block with its numbered label, the heading on the left, the line, buttons and points on the right and a lime square in the corner. Words under `closingContact`; a page can pass its own.
- Sign in: `signIn.show` adds the Sign in link (header and phone menu; hidden in the header on a phone) and `/login/`. The form posts `email` and `password` to `signIn.action`, and `astro.config.mjs` adds that origin to the CSP's `form-action`. Without an action the fieldset is disabled and a note says sign-in isn't connected, so the page never collects anything. Keep it that way, and keep the privacy pages' sign-in section in step.
- Sign up: `signUp` is the address of the app's own sign-up page. Every "Start free" button takes its link from `signUpHref` (`src/lib/sign-up.ts`): the header's and the phone menu's (`SiteHeader`, `MobileMenu`), the homepage hero's first button, the closing bands' first button (`ClosingCta` and the pages that pass their own), and the Free and Growth plans (`Plans`). Without an address they lead to Pricing. "Compare plans" always leads to Pricing and the last plan to Contact. A new sign-up button uses `signUpHref` too.
- The customer stories are the `projects` collection, kept under that name so a site made from Astro Rocket keeps its files; their address is `/customers/` and their words are under `projectsPage`. Each story has Before, What changed and The result, and the three with a quote on the homepage match it.
- The blog and the stories each use one catch-all page (`src/pages/blog/[...slug].astro`, `src/pages/customers/[...slug].astro`) for the list in pages of twelve, the tag pages and the single entry.
- The docs are the `docs` collection: one Markdown file per page in `src/content/docs/`, English only, listed by `group` and `order` (`src/lib/docs.ts`); the groups are `docsGroups` in `theme.config.mjs`. They describe the theme, so check every claim in them against the code, and update the page when you change what it describes.
- `/components` is `src/pages/components/[...slug].astro`: each component in a `Specimen`, whose name, description and code come from `component-registry.json`. The groups are in `src/lib/showcase.ts`.
- A post has a floating share bar (`src/components/blog/ShareBar.astro`): the device's share menu, copy link, X and LinkedIn. It stores nothing.

### Forms

- The contact form and the newsletter are Astro Actions in `src/actions/index.ts`. With `RESEND_API_KEY` they send through Resend (`src/lib/resend.ts`); with an endpoint set they forward JSON there; with neither, production refuses the submission. Keep the refusal: a form that drops a message without saying so is worse than one that shows an error.
- The newsletter signup sits under each blog post (`NewsletterSignup`, `newsletter` in the settings). It's double opt-in: the signup mails a signed link, and `src/pages/api/newsletter.ts` adds the address to Resend only after the click. Keep it that way, and keep `src/i18n/privacy/` in step with what the site does with personal data.
- `src/lib/rate-limit.ts` allows five submissions a minute per IP address, per server instance.

### The animations and effects

- The buttons that ask the visitor to act are Astro Orbit's (`src/components/site/ArrowFillButton.astro`), as on Astro Galaxy and Astro Rocket: a large pill with a disc at its right end that grows to fill the pill on hover or keyboard focus, its icon sliding through; once filled, the icon gets a disc of its own in the other colour, so every button keeps its circle at the right end. They're on the Stage closing band (a pill in the accent with a light disc, and a soft light outline; set in `ClosingCta`), the contact form's Send, the newsletter's Subscribe (48px, `size="md"`, beside the large input) and the newsletter confirmation's Confirm. Grid's closing band keeps Velocity's `Button`. Every label shows twice, so a script that changes a button's words changes every `[data-label]` in it. Keep other buttons Velocity's `Button`.
- On every other button or link, a right arrow (`arrow-right`, as a direct child) slides 3px to the right on hover or focus, as the announcement bar's (the end of `theme.css`; `Icon` puts the name on its svg as `data-icon`).
- The theme's effects are in `src/components/fx/`: the page's plain background (`LightField`), the pointer light on cards (`Spotlight`), the drawn covers (`ProjectCover`), the post's table of contents (`PostToc`), the `AnnounceBar`, `ClosingCta` and `Motion`. Each explains itself at the top of its file.
- `ProjectCover` draws a post's or a story's cover when it has no picture: near-black with a lime glow, a fine grid and four corner marks, a lime icon and the `cover` word or title, the same in light and dark mode. `tone` (violet, magenta, emerald; the names are Astro Rocket's) only moves the glow; a post's comes from its category (`src/lib/post-tone.ts`).
- `Motion` (`motion` in the settings) slides the hero's parts up one after another, drops the header in when a visitor arrives, and reveals the parts below the hero as they scroll into view (`data-reveal`, `data-reveal-children`, `data-reveal-content`; the script marks most itself). It hides nothing under reduced motion, and a jump to an anchor shows the section at once. Keep both. A screenshot script has to show `[data-reveal]`, `.rv` and `[data-reveal-content]` or the page below the first screen comes out blank.

### The header and the announcement bar

- The bar and the floating header are one sticky block: the bar scrolls away with the page, and the block sticks once the header reaches the top (`top` is minus the bar's height, `--announce-h`, which a ResizeObserver measures). Don't move the header with a script, which lags on a phone.
- The header runs the full width of the page. At the top it has no background; once the page scrolls it takes a see-through background with a fine line under it. SiteHeader's script only toggles classes.
- The header shows its menu from 1024px: Features, Pricing, Docs, Customers and Blog, without Home: the logo leads home. About and Contact are in the footer and the phone menu (`MobileMenu`). On an upright phone (below 640px) the search icon, Sign in and the header's button are hidden; the phone menu has them.
