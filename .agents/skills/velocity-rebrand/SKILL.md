---
name: velocity-rebrand
description: Rebrand this Velocity site with a new brand color, theme, fonts, logo, favicon, site name and share-image color. Use when asked to change the brand, colors, typography, logo or site name, or to make the site match a style guide. To set up or rebuild the whole site, use velocity-start-site.
---

# Rebrand the site

**First, read the Project notes in `AGENTS.md`.** They describe this site's own conventions and take priority over the examples here.

In Astro Lumetric the colours are in `src/styles/themes/lime.css`, the design's rules in `src/styles/theme.css`, the fonts in `astro.config.mjs`, and the logo, name and details in `src/config/site.config.ts`, `src/assets/branding/` and `public/favicon.svg`. The theme isn't upgraded with `create-velocity-astro`, so you can edit these files directly.

## 1. The theme's colours

`src/styles/theme.css` imports one theme, `./themes/lime.css`: near-white in light mode, near-black in dark mode (`.dark`), and one lime accent. Velocity's own `default.css` and `midnight.css` are still in `src/styles/themes/` but nothing imports them. There's no colour setting or switch.

**Default light or dark:** set `defaultTheme: 'light'`, `'dark'` (the demo) or `'system'` in `src/config/site.config.ts`. Don't edit `src/layouts/theme-script.js`.

## 2. Set the accent colour

The accent isn't computed from a hue: `lime.css` sets each value. To change it, edit these in `:root`:

| Token | What it is |
|-------|------------|
| `--lime`, `--lime-hover` | The accent as a fill: buttons, badges, bars, dots. The same in both modes. |
| `--on-lime` | Text on the fill. Keep 4.5:1 against `--lime`. |
| `--lime-ink` | The accent for text and thin lines on the light page: a deeper shade with 4.5:1 on `--background`. In `.dark` it's `var(--lime)`. |
| `--lime-glow` | The soft glow behind the Stage heroes; set again in `.dark`. |
| `--rk-hue` | The accent's hue, for the few places that mix their own tint. |
| `--brand-50` to `--brand-950` | Velocity's brand scale for its components: the 300 to 500 are the fill, the 600 and darker the ink and deeper. |

Then put the new fill and its text colour as hex in `src/config/colors.mjs` (`lime`, `onLime`): the favicon, the browser's `theme-color` and the share images read them.

- Keep the names: components use `--lime`, `--on-lime`, `--lime-ink` and the `.text-lime` class whatever the colour is.
- A pale accent (like the lime) can't be text on the light page; that's what `--lime-ink` is for. A deep accent may work as both, but measure.
- Measure every pair again (step 7): `--on-lime` on `--lime`, `--lime-ink` on `--background` and `--background-secondary`, and `--lime` on the dark `--background`.
- Any other token can be changed in `lime.css` the same way, such as `--theme-radius-md` or `--theme-heading-weight`. Light-mode values go in `:root`, dark-mode values in `.dark`. Each design's own shapes are in `theme.css` under `[data-design="grid"]`.

## 3. Change the fonts

Each design has its face: Inter Tight for `stage` and Space Grotesk for `grid`, with JetBrains Mono for both. `astro.config.mjs` registers only the chosen design's face, under `--font-face`, and JetBrains Mono under `--font-face-mono`, with the `fontsourceVariable()` helper, which self-hosts an installed `@fontsource-variable/*` package. `BaseLayout` preloads the first family. `lime.css` points `--theme-font-sans`, `--theme-font-display` and `--theme-font-mono` at those two variables.

To use another face:

1. Install the package: `pnpm add @fontsource-variable/inter`. The helper only reads variable packages.
2. In `astro.config.mjs`, change the family for the design, keeping `cssVariable: '--font-face'`, and copy the weight range from `font-weight` in the package's `index.css`:

   ```js
   fontsourceVariable({ name: 'Inter', pkg: 'inter', cssVariable: '--font-face', weight: '100 900', fallbacks: ['sans-serif'] }),
   ```

3. Remove the package you stopped using. Restart the dev server: the config is read once.

The share images and the favicon's letter are drawn in the design's face when the site builds, from its static `@fontsource` package (WOFF, which they need): `src/config/design-font.mjs` names it. For another face, install its `@fontsource` package too and change `design-font.mjs`.

Don't `@import` font CSS or add `<link>` tags for font services. CSP only allows styles from the site itself, and the preload depends on the Fonts API.

## 4. Replace the logo and favicon

With `branding.logo.letter: true` in `site.config.ts` (the demo), the logo is the first letter of `name` in a lime badge, and the build writes `favicon.svg` with the same letter; while `name` is still "Astro Lumetric" they show a chart icon instead (`src/config/brand-mark.mjs`). For a logo of your own, set `letter: false` and replace the files in `src/assets/branding/`, keeping their names:

| File | Used for |
|------|----------|
| `logomark.svg` | Icon on light backgrounds |
| `logomark-dark.svg` | Icon on dark backgrounds, and the logo on generated share images |
| `logo-full.svg`, `logo-full-dark.svg` | Full logo (`<Logo variant="full" />`) |

- The SVGs are rendered inline, so they can use `currentColor` and `var(--logo-accent, #hex)` to follow the theme.
- Keep a `viewBox`, because share images read it for the aspect ratio.
- Use presentation attributes such as `fill="…"`. Remove `<style>` blocks, `<script>` and event attributes, because CSP blocks them in inline markup. Design-tool exports often contain them.
- Share images draw the logo on a near-black card. `currentColor` becomes white and `--logo-accent` becomes the theme color, so make sure `logomark-dark.svg` reads well on black.

Replace `public/favicon.svg` (the path is set in `branding.favicon.svg`) and set `branding.logo.alt` to the brand name.

## 5. Update the site details

In `src/config/site.config.ts`:

- `name`: page titles, the web manifest, structured data, and the title of the home page's share image.
- `description`, `author`, `email`, `phone`, `address`, `socialLinks`, `twitter`: replace the demo values, or remove the optional ones.
- `branding.colors.themeColor` (hex): the browser toolbar color, the manifest, and the accent on every generated share image. Use the brand's main hex color. Near-black colors are drawn as off-white on the card.
- `branding.colors.backgroundColor` (hex): the PWA splash screen.

Then search for leftover demo branding: `grep -rni lumetric src/config src/i18n/translations src/components/site`. The header's GitHub icon comes from `socialLinks`, and its "Start free" button leads to `signUp` in `src/config/theme.config.mjs`. Ask the user before deleting demo blog posts in `src/content/blog/` or the customer stories in `src/content/projects/`.

## 6. Use semantic classes

When restyling pages or components, use semantic classes such as `bg-background`, `text-foreground-muted`, `border-border` and `bg-brand-600`. Never use raw colors such as `bg-orange-500`, `#f94c10` or `text-[oklch(…)]`, because they ignore the theme and dark mode. If the design needs a role the theme doesn't have, define a token for it in `src/styles/theme.css` rather than hardcoding the value.

## 7. Check your work

1. Run `pnpm validate`.
2. Run `pnpm check:agent`. It scans the source and build output for raw translation keys, CSP problems (inline event handlers, unhashed inline scripts), broken internal links and stubbed forms, and prints the file, the rule and the fix for each. Fix everything it reports.
3. Run `pnpm build && pnpm test:e2e`. Axe fails on brand colors with too little contrast, and the suite fails on any CSP violation. If Playwright has no browser, run `npx playwright install chromium`.
4. Axe runs in light mode. Start the dev server, toggle dark mode and check the accent, the logo and the fonts there too, in both designs.
5. Open a generated share image from the build, such as `og/index.png` in the client output folder, and check the logo and accent color.
