<p align="center"><img src=".github/banner.webp" alt="Astro Flightdeck: a free Astro theme for a software product. The homepage, with a dashboard in its blue hero." width="100%"></p>

# Astro Flightdeck

A free Astro theme by [Hans Martens](https://hansmartens.dev): a ready-made website for a software product (SaaS). It has a homepage with a dashboard in its hero, a pricing page with a Monthly / Yearly switch and a table of plans, docs, customer stories, a blog, About, Contact and a privacy page. It comes in one of two colours and one of four languages. Put your product's name in place of "Astro Flightdeck" and change the text.

**Demo:** [astro-flightdeck.vercel.app](https://astro-flightdeck.vercel.app). The demo's product, Flightdeck, is made up, and so are its companies, people, quotes, prices and figures.

Astro Flightdeck is built on [Astro Rocket](https://github.com/hansmartensdev/Astro-Rocket), Hans's theme for freelancers, which is built on [Velocity](https://github.com/southwellmedia/velocity) by Southwell Media.

<p align="center"><img src=".github/screenshot-pricing.webp" alt="The pricing page: three plans, the middle one marked, with a Monthly and Yearly switch above them." width="49%"> <img src=".github/screenshot-features.webp" alt="The features: cards with an uptime strip, Web Vitals rings, an alert, top pages, a status page and a monthly report." width="49%"></p>

<p align="center"><img src=".github/colour-blue.webp" alt="The Astro Flightdeck demo's homepage in blue, the default, in dark mode, on a MacBook and an iPhone." width="49%"> <img src=".github/colour-violet.webp" alt="The same homepage in violet." width="49%"></p>
<p align="center"><sub>Blue and violet: the colour is one setting in <code>src/config/theme.config.mjs</code>.</sub></p>

## What's in it

- **A homepage for a product:** a hero with a dashboard drawn in HTML and CSS in the site's colour, a row of customer names, the features as a bento grid of six cards, each with a small picture (uptime, Web Vitals, an alert, top pages, a status page, a monthly report), a split section about alerts, three steps, figures that count up, the plans, quotes, questions and a closing band.
- **Pricing:** three plans with the middle one marked, a Monthly / Yearly switch, a table of what each plan includes, the questions and a closing band. Prices and features are in the translations file.
- **Questions with structured data:** the FAQ on the homepage and the pricing page sends its questions to search engines as `FAQPage`.
- **Two colours:** Blue, the default, is Tailwind CSS's blue scale. Violet is the other. One setting colours the whole site: the hero, the dashboard, the buttons, the cards' edges, the covers, the favicon and the share images.
- **Light and dark mode,** the same layout in both, with a button in the header. The hero stays dark in the site's colour in both.
- **A calm page:** no moving light or patterns behind it. The sections take turns on two quiet backgrounds, and cards have an edge in the site's colour. The footer is dark in both modes.
- **A floating header** with no background at the top of the page; its capsule comes in as soon as the page scrolls. The menu is Features, Pricing, Docs, Customers and Blog, with a "Start free" button.
- **Docs** at `/docs/`: one Markdown file per page, in groups.
- **Blog:** tags, pages of twelve posts, covers the theme draws from a word and an icon, a table of contents beside each post, a reading bar, share buttons, related posts, comments from Giscus or Artalk, an RSS feed and a newsletter signup under each post.
- **Customer stories** at `/customers/`: six example stories, each with Before, What changed and The result, a quote and the plan's features it uses. A story can have a gallery of pictures and videos.
- **Search** with Pagefind, with filters for posts, customer stories and pages.
- **Forms:** a contact form and a newsletter with double opt-in, both through Resend, with a limit of five submissions a minute per IP address.
- **Animations:** the hero's parts slide up one after another, and sections and cards rise into view as they're scrolled to. Under reduced motion everything shows at once.
- **Four languages:** English, Spanish, French and Dutch, every word of the theme included.
- **70 components** from Velocity, listed in `component-registry.json` and shown live on the components page.
- **Geist and Geist Mono** by Vercel, served from the site itself.
- From Velocity: Astro 7, Tailwind CSS 4, TypeScript, a strict Content Security Policy, share images made at build time, structured data and a sitemap.

## Getting started

You need Node.js 22.23.4 or later and pnpm 10.

```bash
git clone https://github.com/hansmartensdev/Astro-Flightdeck.git my-site
cd my-site
pnpm install
cp .env.example .env
pnpm dev
```

The site runs at http://localhost:4321. Set `SITE_URL` in `.env` and on your host to your site's address: the canonical links, the sitemap, the share images and the newsletter's confirmation link use it.

## Make it yours

1. **Your product's name and details:** `name`, `description`, `email` and `socialLinks` in `src/config/site.config.ts`. The name is the logo and the favicon's letter. The GitHub link in `socialLinks` is the GitHub icon in the header.
2. **Your colour:** `color` in `src/config/theme.config.mjs`.
3. **Your words:** every word on the pages is in `src/i18n/translations/<language>.ts`, grouped by page: `home` for the homepage, `plans` for the plans and prices, `pricingPage`, `about`, `contact` and so on.
4. **Your posts:** replace the demo's files in `src/content/blog/en/`.
5. **Your own logo,** if you have one: set `letter` to `false` under `branding.logo` in `site.config.ts`, put `logo-full.svg` and `logo-full-dark.svg` in `src/assets/branding/`, and your icon in `public/favicon.svg`.

The demo post "Make Astro Flightdeck yours" goes through the same steps.

## Settings

The theme's switches are in `src/config/theme.config.mjs`. Each one is explained in the file.

| Setting | What it does |
|---|---|
| `language` | The site's language: `'en'`, `'es'`, `'fr'` or `'nl'` |
| `color` | The site's colour: `'blue'` or `'violet'` |
| `colorSwitch` | `true` shows two dots in the footer for visitors to choose the colour; `false` keeps one; the demo shows it |
| `projects` | `false` removes the customer stories at `/customers/` and their menu item |
| `docs` | `false` removes the docs at `/docs/` and the links to them |
| `motion` | `false` turns the animations off |
| `newsletter` | `false` removes the newsletter signup under each blog post |
| `readingProgress` | `false` removes the reading bar from blog posts |
| `backToTop` | `false` removes the back-to-top button with its progress ring |
| `comments` | Comments under posts: `enabled`, `provider` (`'giscus'` or `'artalk'`) and its settings. A post with `comments: false` has none |
| `showcase` | `false` leaves the components page out of the built site; `pnpm dev` still shows it |
| `announcement` | The bar above the header: `show`, `mobile` (`false` hides it on a phone), `closable` (`false` leaves out the close button), an `id`, and its `items`, each with a link and the key of its words in the translations |

The rest is where Velocity puts it:

- **The menu, the routes and the header button:** `src/config/nav.config.ts`.
- **The footer:** `src/components/site/SiteFooter.astro`.
- **Light or dark on a first visit:** `defaultTheme` in `site.config.ts`: `'dark'` (the demo), `'light'` or `'system'`.
- **The colour scales:** `src/styles/theme.css`.

## Content

**Posts** are `.md` or `.mdx` files in `src/content/blog/<language>/`; the file name is the address. Besides Velocity's fields (`title`, `description`, `publishedAt`, `author`, `tags`, `image`, `featured`, `draft`), a post takes `category`, `cover` (the word on the drawn cover), `icon` (a [Lucide](https://lucide.dev/icons) name or a brand mark such as `brand-astro`) and `comments: false`.

**Customer stories** are Markdown files in `src/content/projects/<language>/`, with a `category` (`agency`, `shop` or `software`), the customer's name, the year and what they use.

**Docs** are Markdown files in `src/content/docs/`, with a `group` and an `order`. The groups and their order are `docsGroups` in `src/config/theme.config.mjs`.

**Old addresses** go in `src/config/redirects.mjs`, as `'/old/': '/new/'`.

## Forms

The contact form and the newsletter send through [Resend](https://resend.com). Set these in `.env` and on your host:

| Variable | |
|---|---|
| `RESEND_API_KEY` | Your Resend key |
| `RESEND_FROM_EMAIL` | The sender, on a domain you verified in Resend; without it, `email` in `site.config.ts` |
| `RESEND_SEGMENT_ID` | Optional: the segment confirmed subscribers go into |

Contact messages go to `email` in `site.config.ts`. The newsletter is double opt-in: a signup gets an email with a link to `/newsletter/`, and the address goes into Resend's contacts only after the click.

Without Resend, `CONTACT_FORM_ENDPOINT` and `NEWSLETTER_ENDPOINT` forward each submission as JSON to your own endpoint. With neither, a live site refuses a submission instead of losing it, and the form shows an error.

## Languages

A site has one language, `language` in `theme.config.mjs`: English, Spanish, French or Dutch. The menus, the pages, the plans, the forms and their emails, and the privacy page come from `src/i18n/translations/<language>.ts` and `src/i18n/privacy/<language>.astro`. The demo's posts are in English only, so a site in another language starts with an empty blog.

For several languages on one site, list them in `src/i18n/locales.mjs` (Velocity's multilingual routing); the `velocity-add-locale` skill in `.agents/skills/` walks through it.

## Deploying

The forms run on a server, so the site needs a host that runs one. The build picks its adapter from the host: Vercel, Netlify and Cloudflare are detected, and anything else gets Astro's Node server. `DEPLOY_TARGET` (`node`, `vercel`, `netlify` or `cloudflare`) overrides it. Cloudflare needs its adapter first: `pnpm add @astrojs/cloudflare`.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | The dev server at http://localhost:4321 |
| `pnpm build` | The production build, with the search index |
| `pnpm preview` | Serves the build |
| `pnpm check` | Astro and TypeScript diagnostics |
| `pnpm lint` | ESLint |
| `pnpm test` | Unit tests |
| `pnpm test:e2e` | End-to-end and accessibility tests, after `pnpm build` |
| `pnpm validate` | Lint, check, unit tests, build and `check:agent` |

## Working with AI assistants

`AGENTS.md` and `.agents/velocity.md` tell an AI coding assistant (Claude Code, Codex, Cursor and others) where things are and which rules keep a change in line with the theme. The skills in `.agents/skills/` walk it through common tasks: a new page, a component, content, a language, the forms, a new brand.

## Credits and licence

Astro Flightdeck is made by [Hans Martens](https://hansmartens.dev), built with [Claude Code](https://www.anthropic.com/claude-code). It's built on [Astro Rocket](https://github.com/hansmartensdev/Astro-Rocket), his theme for freelancers, and on [Velocity](https://github.com/southwellmedia/velocity) by [Southwell Media](https://southwellmedia.com), published under the MIT licence.

MIT licence, see [LICENSE](LICENSE).
