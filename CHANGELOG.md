# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## Unreleased

### Removed

- **Emerald:** the theme has two colours now, blue and violet. `color: 'emerald'` is gone, with its scale in `theme.css`, its shades in `colors.mjs`, its dot in the colour switch and its name in the four languages. A visitor who had chosen emerald gets the site's own colour. The green covers of engineering posts are a post tone of their own and stay.

### Changed

- **A card moves as one, also on the first screen:** a list inside a card, such as a plan's features, no longer rises in line by line when the card is already on the screen as the page opens (the Starter plan on the Pricing page, on a phone). Each card rises in as one block, one after another.
- **One flat silver for buttons on every dark ground:** the hero's button, the header's, the announcement bar's tag, the closing band's button and every primary button in dark mode are now the same flat soft silver, with a thin edge and dark text (16.3:1), a step lighter on hover. The soft gradient is gone, and the closing band's button is no longer white. The outline buttons beside them have their text and icon in the same silver instead of white.
- **The highlight on a flat block:** the homepage heading's last line sits on the same flat silver, without the gradient. In violet its words are the 600 instead of the 700, which read almost black on the block; they're now as bright as blue's (5.6:1).
- **The demo shows the colour switch:** two dots in the footer, blue and violet, so a visitor can see the theme in each colour. The browser keeps the choice for the next page, and the privacy page says so. `colorSwitch: false` in `src/config/theme.config.mjs` takes the dots away and keeps the one colour in `color`.
- **No jump arriving on a post or a customer story in Safari:** moving from another page, the old page used to fade out over the new page's picture and title while they rose, and the story cards' covers stayed on top of the picture for a moment; Safari showed it as a jump. Arriving on a post or a story, the old page now goes at once and the page's own rise plays on its own, as on a first visit.
- **The homepage's heading is highlighted**, after deployvelocity.com: the last line, "up, fast and found", on a block of the hero's silver with its words in the brand's 700, and the line before it a softer grey. The heading's lines are balanced, so no word stands alone on a phone.
- **On an upright phone the header has no search icon**, so it has room to breathe: the phone menu opens with its search field instead. Held sideways, and on larger screens, the icon stays.

---

## 1.0.0

The first version of Astro Flightdeck, a theme for a software product, made from Astro Rocket 3.0.

### Added

- **A product homepage:** a hero with a dashboard drawn in HTML and CSS (`AppMock`), a row of customer names, the features as a bento grid of six cards, each with a small picture (`Bento`), a section about alerts, three steps, figures that count up, the plans (`Plans`), quotes, questions (`Faq`) and a closing band.
- **A pricing page** at `/pricing/`: the plans with a Monthly / Yearly switch, a table of what each plan includes, the questions and a closing band.
- **Questions with structured data:** `Faq` adds `FAQPage` for search engines.
- **Blue as the default colour,** Tailwind CSS's blue scale (v4). Violet and Emerald stay as the other two.
- **A gauge as the theme's mark:** the logo badge and the favicon show Lucide's gauge while the site is called Astro Flightdeck, and the first letter of your own name once you change it.
- **The demo's words in four languages:** English, Spanish, French and Dutch.

### Changed from Astro Rocket

- The header's menu is Features, Pricing, Docs, Customers and Blog, with a "Start free" button; About and Contact are in the footer and the phone menu.
- The footer's columns are Product and More.
- Projects are customer stories at `/customers/` (Clientes, Clients, Klanten): six example stories in three categories, Agency, Online shop and Software, each with Before, What changed and The result. Astro Rocket's demo projects and their screenshots are gone.
- The demo posts describe Astro Flightdeck.
- About tells the product's story: its figures, the rules it holds to and a timeline. Contact asks for a question about the plans or a trial.
- The call to action before the footer is an inset card with the grid, a light rim, three short points and a status panel of the demo's sites with their uptime; it says "Your first site is free", with buttons to Pricing and Contact.
- Geist for text and headings and Geist Mono for code, in place of Astro Rocket's Manrope, Outfit and JetBrains Mono; the share images and the favicon's letter use Geist too.
- The homepage's hero has the grid of fine lines too, like every other page.
- The docs describe Astro Flightdeck.
- A post's share bar is a rail beside the text from 1280px wide; on smaller screens it appears once the post's title and author have scrolled away, so it never covers them.
- Post titles, the blog's closing band and the 404 page's buttons are in sentence case.

### Removed

- Astro Rocket's freelancer homepage (`PortfolioHomeView`) and the Services page.
- Astro Rocket 2.7's old addresses in `src/config/redirects.mjs`.
