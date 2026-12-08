# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## Unreleased

### Changed

- **Cards on the first screen fade in and rise as in Astro Rocket 2.7:** on a phone a card at the foot of the first screen was drawn in place, then pulled down and risen, so it seemed to come up from deeper. The parts below the hero are now hidden from the first paint, only the top three-quarters of the screen count as the first screen, and what's there fades in and rises 250ms after load, 80ms apart.

## 1.0.0

The first version of Astro Lumetric, a theme for a software product, made from Astro Flightdeck 1.0.0.

### Added

- **Two designs, one setting:** `design` in `src/config/theme.config.mjs`. `'stage'`, the default, has a centred hero over a soft lime glow with the product's dashboard under it, and rounded cards. `'grid'` rules the page into columns with fine lines, numbers its sections, sets the features as cells that share their borders and puts a bar chart under a large left-aligned heading (`HeroStrip`). The closing band and the sign-in page have a version for each.
- **Near-black and lime:** dark mode is near-black and light mode near-white, with one lime accent for the buttons, badges, highlights and charts, always with dark text on it (`src/styles/themes/lime.css`). Text and thin lines in the accent use a deeper lime on the light page, so they keep 4.5:1.
- **Sign in:** a "Sign in" link in the header and the phone menu, and a `/login/` page with an email and password form (`signIn` in the settings). The form posts to your app's own address, `signIn.action`, which the Content Security Policy allows; without one its fields are switched off and it sends nothing. The privacy page says what happens when it's connected.
- **Sign up:** `signUp` in the settings, your app's own sign-up page. The "Start free" buttons lead there: the header's and the phone menu's, the homepage hero's first button, the closing bands' first button, and the Free and Growth plans. Without an address they lead to the Pricing page.
- **A new demo product, Lumetric:** product analytics without cookies. The homepage, the plans (Free, Growth and Scale), About, Contact, the customer stories, the posts and the docs describe it. Its companies, people, quotes, prices and figures are made up.
- **The dashboard** under the Stage hero (`AppMock`): four figures, a chart of this week against last and a checkout funnel, drawn in HTML and CSS.
- **Six feature cards** with a small picture each (`Bento`): funnels, cohorts, live visitors, paths, no cookies and the weekly email.
- **A section on privacy** on the homepage, with the one line of code a site adds.
- **Covers in lime on near-black:** the covers the theme draws for posts and stories have a lime glow, a fine grid and a lime icon, the same in light and dark mode.
- **Fonts:** Inter Tight for Stage, Space Grotesk for Grid, and JetBrains Mono for the small labels in both, served from the site. The share images and the favicon's letter are drawn in the design's face.
- **A chart as the theme's mark:** the logo badge and the favicon show Lucide's `chart-no-axes-column` while the site is called Astro Lumetric, and the first letter of your own name once you change it.

### Changed from Astro Flightdeck

- The closing band is a near-black card with a lime glow (Stage) or a ruled block with a lime square in its corner (Grid), with "Your first site is free" and three short points. The status panel is gone.
- The footer follows light and dark mode.
- The header's button and icons are set in `src/components/site/SiteHeader.astro`; `headerConfig` in `nav.config.ts` keeps only the menu's width and extra items.
- The figures on the homepage no longer count up.

### Removed

- The colour setting and the colour switch: `color`, `colorSwitch`, the blue and violet scales and `ColorSwitch.astro`. The theme has one colour scheme; change the lime in `lime.css` and `colors.mjs`.
- Geist and Geist Mono. The share images and the favicon's letter are drawn in the design's face too (`src/config/design-font.mjs`).
- Flightdeck's demo content: its six customer stories, the post about choosing a colour and the uptime figures.
