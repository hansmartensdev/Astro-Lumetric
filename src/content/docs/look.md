---
title: Designs and colours
description: The two designs, the three accent colours and how to change one, the typefaces, and the letter logo or your own.
group: Make it yours
order: 2
---

## The two designs

`design` in `src/config/theme.config.mjs` picks one of two designs: `'stage'` (the default) or `'grid'`. Both are the same site, with the same pages, words and colours; they differ in layout and type. `BaseLayout` puts the choice on `<html data-design>`, the rules both share and each design's own are in `src/styles/theme.css`, and the parts that differ (the hero, the homepage, the features, the closing band, the sign-in page) render their own markup for each.

| | `stage` | `grid` |
|---|---------|--------|
| The page | Sections on the page's own background, some on the second background (`tone="secondary"` on `Section`) | Ruled into four columns by fine lines that stay in place behind the page (on a phone, only the column's two edges); one background, and each section starts with a line across the column |
| The hero | Centred, with a soft lime glow behind it; on the homepage the dashboard picture (`AppMock`) under the buttons | Left-aligned, with a larger heading; on the homepage the last word of the first line sits on a lime block, two figures stand beside the buttons, and a bar chart (`HeroStrip`) runs under them |
| Section headings | A small label in lime capitals above the heading | The label on the section's line, numbered down the page: 01, 02… |
| Cards | Rounded, with gaps between them | Square, side by side on the lines, sharing their borders |
| The closing band | A rounded near-black card with a lime glow at its foot, centred, the same in light and dark mode | No card: a ruled block with a numbered label, the heading on the left, the line, the buttons and the points on the right, and a lime square in the corner |
| The header | A fine line under it, across the page | The line only across the ruled column |
| The sign-in page | One card in the middle, over a lime glow | Two halves: the heading on the left, the form on the right |
| Typeface | Inter Tight | Space Grotesk |

Both use JetBrains Mono for small labels, figures and code.

`astro.config.mjs` reads `design` to load only that design's typeface, so restart `pnpm dev` after changing it.

## The colours

The site is near-white in light mode and near-black in dark mode, with one accent for the buttons, badges, highlights, charts and glows. `color` in `src/config/theme.config.mjs` picks the accent:

| `color` | The accent | Text on it |
|---------|------------|------------|
| `'lime'` (the default) | A bright lime | Dark, in both modes |
| `'orange'` | Velocity's International Orange | Dark, in both modes |
| `'violet'` | Astro Aurora's violet, as on Astro Rocket: a deep violet, with a lighter violet for text in dark mode | White |

`BaseLayout` puts the choice on `<html data-color>`. The colours are in `src/styles/themes/`: `lime.css` holds the whole scheme (the greys, the backgrounds, the borders and the dark mode's values, under `.dark`) with the lime, and `orange.css` and `violet.css`, loaded after it, change only the accent when their colour is chosen. With `colorSwitch: true` the footer shows three dots for a visitor to try the three accents (`src/components/site/ColorSwitch.astro`): the page changes at once, and the browser keeps the choice as `color` in its local storage, which the privacy page then mentions. The favicon and the share images stay in `color`. Visitors choose light or dark with the button in the header, and the demo opens in dark mode (`defaultTheme` in `site.config.ts`). Where these docs say "lime", they mean the accent, whichever you choose.

| Token | What it's for |
|-------|---------------|
| `--lime` | The accent as a fill: the primary buttons, badges, bars and dots |
| `--lime-hover` | A primary button under the pointer |
| `--on-lime` | Text on the fill (16:1 on the lime, 4.8:1 on the orange, 6.7:1 white on the violet) |
| `--lime-ink` | The accent as text or a thin line, kept at 4.5:1 or more: a deeper shade on the light page (the lime and the orange are too pale to read there) and in dark mode the lime or the orange itself, or the lighter violet. `.text-lime` uses it. |
| `--lime-bright` | The accent on the covers the theme draws, which are near-black in both modes: the fill itself, or the lighter violet |
| `--lime-glow` | The soft glow behind the `stage` heroes and the sign-in page, and under the marked plan in `stage`, mixed from the accent |
| `--swatch-lime`, `--swatch-orange`, `--swatch-violet` | The three accents' fills, for the dots of the colour switch |
| `--rk-hue` | The accent's hue (122, 38 or 295), for the few places that mix their own tint |
| `--brand-50` to `--brand-950` | The scale Velocity's components read, in the accent |

The tokens keep the name `lime` whatever the colour, so the components read the same names for all three. A few parts are dark in both modes: the announcement bar, the dashboard picture, the `stage` closing band and the covers the theme draws. Inside the classes `dark rk-dark-scope`, anything takes the dark mode's colours.

`src/config/colors.mjs` holds each accent and the text on it as hex, for what can't read CSS: the favicon, the browser's toolbar colour and the share images. They follow `color` too.

### Changing an accent

1. In the colour's file (`lime.css`, `orange.css` or `violet.css`), change `--lime`, `--lime-hover`, `--on-lime`, `--lime-ink`, `--lime-bright`, `--rk-hue` and the `--brand-*` scale, and the dark mode's values. Keep `--on-lime` readable on `--lime` (4.5:1 at least) and `--lime-ink` at 4.5:1 on the light page and in dark mode.
2. In `src/config/colors.mjs`, put the new fill and the text on it in as hex.
3. If you use your own logo files, change the colour in them too.

The buttons follow: the primary is the accent's fill with its text colour; the outline buttons have a border in the stronger border colour and the page's text.

## The fonts

The typefaces are served from the site itself, through Astro's Fonts API. `fonts` in `astro.config.mjs` registers the design's face as `--font-face` (Inter Tight for `stage`, Space Grotesk for `grid`) and JetBrains Mono as `--font-face-mono`, from their `@fontsource-variable` packages. `lime.css` maps them to `--theme-font-sans`, `--theme-font-display` and `--theme-font-mono`.

For another typeface: install its `@fontsource-variable` package and change the design's line in `fonts` in `astro.config.mjs` to it, keeping `cssVariable: '--font-face'`. Don't `@import` font CSS.

The share images (`integrations/og-images.mjs`) and the favicon's letter (`src/lib/favicon/svg.ts`) are drawn in the design's face too, when the site builds: `src/config/design-font.mjs` names it and reads it from its static `@fontsource` package (`@fontsource/inter-tight` or `@fontsource/space-grotesk`), because they need WOFF files rather than the pages' WOFF2. For another typeface, install its `@fontsource` package as well and add it to `design-font.mjs`.

## The logo and the favicon

With `letter: true` under `branding.logo` in `site.config.ts`, the logo is the first letter of your `name` on a square in the accent, beside the name (`src/components/site/Monogram.astro`). While `name` is still the theme's own, "Astro Lumetric", the square shows Lucide's `chart-no-axes-column`, a small bar chart, instead (`src/config/brand-mark.mjs`); put in your own name and it shows its first letter.

When the site builds, `integrations/favicon.mjs` writes `favicon.svg` as the same badge: the letter (or the bar chart) in the accent's text colour on a rounded square in the accent, both from `src/config/colors.mjs`. The letter is drawn as a shape, so it shows where the font isn't loaded. In `pnpm dev` the browser shows `public/favicon.svg` instead.

For your own logo, set `letter` to `false` and put your files in `src/assets/branding/`:

| File | Where |
|------|-------|
| `logo-full.svg` | Your logo with your name, on light backgrounds |
| `logo-full-dark.svg` | The same, on dark backgrounds |
| `logomark.svg`, `logomark-dark.svg` | The mark alone |

Your own favicon goes in `public/favicon.svg`; with `letter: false` the build leaves it alone.

## The share images

Every page gets a share image, 1200 × 630, made when the site builds: a near-black card with the mark, the site's name, the page's title and description, and the address beside a short bar in the accent (`branding.colors.themeColor`). The mark comes from `logomark-dark.svg`, or `logomark.svg` without it, whichever logo the site shows, so replace those with your own mark. A `var(--logo-accent)` fill in them is drawn in the theme colour.
