<p align="center"><img src=".github/banner.webp" alt="Astro Lumetric: a free Astro theme for a software product. The homepage in dark mode, with the dashboard under its hero and a lime accent." width="100%"></p>

# Astro Lumetric

A free Astro theme by [Hans Martens](https://hansmartens.dev): a ready-made website for a software product (SaaS). It has a homepage with the product's dashboard under its hero, a pricing page with a Monthly / Yearly switch and a table of plans, a sign-in page, docs, customer stories, a blog, About, Contact and a privacy page. It comes in two designs, Stage and Grid, near-black in dark mode and near-white in light mode with one accent (lime, orange or violet), and in one of four languages. Put your product's name in place of "Astro Lumetric" and change the text.

**Demo:** [astro-lumetric.vercel.app](https://astro-lumetric.vercel.app). The demo's product, Lumetric, is made up, and so are its companies, people, quotes, prices and figures.

Astro Lumetric started from [Astro Flightdeck](https://github.com/hansmartensdev/Astro-Flightdeck), Hans's theme for a software product, which is built on [Astro Rocket](https://github.com/hansmartensdev/Astro-Rocket) and on [Velocity](https://github.com/southwellmedia/velocity) by Southwell Media.

<p align="center"><img src=".github/design-stage.webp" alt="The homepage in the Stage design: a centred heading over a soft lime glow, with the dashboard under it." width="49%"> <img src=".github/design-grid.webp" alt="The homepage in the Grid design: a page ruled into columns, a large heading on the left and a bar chart under it." width="49%"></p>
<p align="center"><sub>Stage and Grid: the design is one setting in <code>src/config/theme.config.mjs</code>.</sub></p>

## What's in it

- **Two designs of one site:** `design: 'stage'` (the default) has a centred hero with a soft lime glow and the dashboard under it, and rounded cards. `design: 'grid'` rules the page into columns with fine lines, numbers its sections, sets its cards as cells that share their borders and puts a bar chart under a large left-aligned heading. Both have the same pages, words and colours.
- **Three accent colours:** near-black in dark mode, near-white in light mode, and one accent for the buttons, badges, highlights and charts: `color: 'lime'` (the default), `'orange'` (Velocity's International Orange) or `'violet'` (Astro Aurora's violet, as on Astro Rocket). Text keeps 4.5:1 on each, in both modes. Dark mode is the default, with a light/dark button in the header.
- **A homepage for a product:** the hero, the dashboard drawn in HTML and CSS (`AppMock`), a row of customer names, the features as six cards with a small picture each (`Bento`), a section on privacy with the one line of code to add, three steps, figures, the plans (`Plans`), quotes, questions (`Faq`) and a closing band.
- **Pricing:** three plans with the middle one marked, a Monthly / Yearly switch, a table of what each plan includes, the questions and a closing band. Prices and features are in the translations file.
- **Sign in and sign up:** a "Sign in" link in the header and a `/login/` page with an email and password form that posts to your app's own sign-in address. Without an address the form is switched off and sends nothing. The "Start free" buttons lead to your app's sign-up page, or to Pricing until you set one.
- **Questions with structured data:** the questions on the homepage and the pricing page go to search engines as `FAQPage`.
- **A sticky header** with no background at the top of the page; it takes a see-through background with a fine line under it as soon as the page scrolls. The menu is Features, Pricing, Docs, Customers and Blog, with "Sign in" and a "Start free" button.
- **Docs** at `/docs/`: one Markdown file per page, in groups, with a sidebar, a table of contents and a copy button on each code block.
- **Blog:** tags, pages of twelve posts, covers the theme draws from a word and an icon, a table of contents beside each post, a reading bar, share buttons, related posts, comments from Giscus or Artalk, an RSS feed and a newsletter signup under each post.
- **Customer stories** at `/customers/`: six example stories, each with Before, What changed and The result. A story can have a gallery of pictures and videos.
- **Search** with Pagefind, with filters for posts, customer stories and pages.
- **Forms:** a contact form and a newsletter with double opt-in, both through Resend, with a limit of five submissions a minute per IP address.
- **Animations:** the hero's parts slide up one after another, and sections and cards rise into view as they're scrolled to. Under reduced motion everything shows at once.
- **Four languages:** English, Spanish, French and Dutch, every word of the theme included.
- **70 components** from Velocity, listed in `component-registry.json` and shown live on the components page.
- **Fonts served from the site itself:** Inter Tight (Stage) or Space Grotesk (Grid), and JetBrains Mono for the small labels. The share images and the favicon's letter use the design's face too.
- From Velocity: Astro 7, Tailwind CSS 4, TypeScript, a strict Content Security Policy, share images made at build time, structured data and a sitemap.

## Getting started

You need Node.js 22.23.4 or later and pnpm 10.

```bash
git clone https://github.com/hansmartensdev/Astro-Lumetric.git my-site
cd my-site
pnpm install
cp .env.example .env
pnpm dev
```

The site runs at http://localhost:4321. Set `SITE_URL` in `.env` and on your host to your site's address: the canonical links, the sitemap, the share images and the newsletter's confirmation link use it.

## Make it yours

1. **Your product's name and details:** `name`, `description`, `email` and `socialLinks` in `src/config/site.config.ts`. The first letter of the name is the logo and the favicon. The GitHub link in `socialLinks` is the GitHub icon in the header.
2. **Your design:** `design` in `src/config/theme.config.mjs`, `'stage'` or `'grid'`. Restart `pnpm dev` after changing it: the config loads only that design's font.
3. **Sign in and sign up:** `signIn.action` in `theme.config.mjs`, your app's sign-in address, or `signIn.show: false` to remove the link and the page; and `signUp`, your app's sign-up page, where the "Start free" buttons lead (without it, they lead to the Pricing page).
4. **Your words:** every word on the pages is in `src/i18n/translations/<language>.ts`, grouped by page: `home` for the homepage, `bento` for the features' pictures, `plans` for the plans and prices, `pricingPage`, `about`, `contact`, `login` and so on.
5. **Your posts and stories:** replace the demo's files in `src/content/blog/en/` and `src/content/projects/en/`.
6. **Your own logo,** if you have one: set `letter` to `false` under `branding.logo` in `site.config.ts`, put `logo-full.svg` and `logo-full-dark.svg` in `src/assets/branding/`, and your icon in `public/favicon.svg`.

The demo post "Make Astro Lumetric yours" goes through the same steps.

## Settings

The theme's switches are in `src/config/theme.config.mjs`. Each one is explained in the file.

| Setting | What it does |
|---|---|
| `language` | The site's language: `'en'`, `'es'`, `'fr'` or `'nl'` |
| `design` | The design: `'stage'` (the default) or `'grid'` |
| `signIn` | `show` (`false` removes the Sign in link and `/login/`) and `action`, the address the form posts to; empty, the form sends nothing |
| `signUp` | The address of your app's sign-up page: the "Start free" buttons lead there (the header, the hero, the closing bands, the Free and Growth plans); empty, they lead to the Pricing page |
| `projects` | `false` removes the customer stories at `/customers/` and their menu item |
| `docs` | `false` removes the docs at `/docs/` and the links to them |
| `docsGroups` | The docs' groups, in the order the sidebar shows them |
| `motion` | `false` turns the animations off |
| `newsletter` | `false` removes the newsletter signup under each blog post |
| `readingProgress` | `false` removes the reading bar from blog posts |
| `backToTop` | `false` removes the back-to-top button with its progress ring |
| `comments` | Comments under posts: `enabled`, `provider` (`'giscus'` or `'artalk'`) and its settings. A post with `comments: false` has none |
| `showcase` | `false` leaves the components page out of the built site; `pnpm dev` still shows it |
| `announcement` | The bar above the header: `show`, `mobile` (`false` hides it on a phone), `closable` (`false` leaves out the close button), an `id`, and its `items`, each with a link and the key of its words in the translations |

The rest is where Velocity puts it:

- **The menu and the routes:** `src/config/nav.config.ts`. The header's button and icons: `src/components/site/SiteHeader.astro`.
- **The footer:** `src/components/site/SiteFooter.astro`.
- **Light or dark on a first visit:** `defaultTheme` in `site.config.ts`: `'dark'` (the demo), `'light'` or `'system'`.
- **The colours:** `src/styles/themes/lime.css` (the scheme and the lime), `orange.css` and `violet.css` (the other two accents), picked by `color` in `theme.config.mjs`, with each accent and the text on it as hex in `src/config/colors.mjs` for the favicon and the share images. Each design's own rules are in `src/styles/theme.css`.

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

The sign-in form isn't one of these: it posts straight to `signIn.action`, your app's own address, and the site never sees what's typed in it.

## Languages

A site has one language, `language` in `theme.config.mjs`: English, Spanish, French or Dutch. The menus, the pages, the plans, the forms and their emails, and the privacy page come from `src/i18n/translations/<language>.ts` and `src/i18n/privacy/<language>.astro`. The demo's posts and stories are in English only, so a site in another language starts with an empty blog.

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

Astro Lumetric is made by [Hans Martens](https://hansmartens.dev), built with [Claude Code](https://www.anthropic.com/claude-code). It started from [Astro Flightdeck](https://github.com/hansmartensdev/Astro-Flightdeck) and is built on [Astro Rocket](https://github.com/hansmartensdev/Astro-Rocket), his theme for freelancers, and on [Velocity](https://github.com/southwellmedia/velocity) by [Southwell Media](https://southwellmedia.com), published under the MIT licence.

MIT licence, see [LICENSE](LICENSE).
