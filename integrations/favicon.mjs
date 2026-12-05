/**
 * Astro Lumetric: the favicon, written after every build.
 *
 * The first letter of the site's name (or, while the name is still the
 * theme's own, Lucide's chart-no-axes-column: src/config/brand-mark.mjs), in
 * the accent's text colour on a square in the accent (theme.config.mjs →
 * color): the same badge as the logo in the header (site/Monogram.astro). The
 * name comes from the built homepage (its og:site_name) and the colours from
 * src/config/colors.mjs, so the favicon
 * follows them without a setting of its own. With your own logo (site.config.ts →
 * branding.logo.letter: false) the page has no letter badge, and this leaves
 * your public/favicon.svg as it is.
 *
 * The letter is drawn as a shape (src/lib/favicon/svg.ts, from Rocket 2.7),
 * not as text, so it shows wherever the icon is used, also where the font
 * isn't loaded, such as search results. It runs in astro:build:done, which
 * is always Node, whatever the deploy target. In `astro dev`,
 * public/favicon.svg shows instead.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { colorHex } from '../src/config/colors.mjs';
import { settings } from '../src/config/theme.config.mjs';
import { showsThemeMark, THEME_ICON_EXPORT } from '../src/config/brand-mark.mjs';

export default function favicon() {
  return {
    name: 'theme-favicon',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        let html;
        try {
          html = await readFile(join(out, 'index.html'), 'utf8');
        } catch {
          logger.warn('no index.html in the build; the favicon stays public/favicon.svg');
          return;
        }
        if (!html.includes('data-letter-logo')) {
          logger.info('own logo: favicon.svg is public/favicon.svg');
          return;
        }
        const name = html.match(/<meta property="og:site_name" content="([^"]*)"/)?.[1] ?? '';
        const letter = name.trim().charAt(0).toUpperCase() || 'A';
        const { buildFaviconSvg, buildFaviconIconSvg } = await import('../src/lib/favicon/svg.ts');
        if (showsThemeMark(name)) {
          const lucide = await import('lucide');
          await writeFile(join(out, 'favicon.svg'), buildFaviconIconSvg(lucide[THEME_ICON_EXPORT], colorHex.accent, colorHex.onAccent, 48, colorHex.accent));
          logger.info(`favicon.svg: the theme's mark in ${settings.color}`);
          return;
        }
        await writeFile(join(out, 'favicon.svg'), buildFaviconSvg(letter, colorHex.accent, colorHex.onAccent, 48, colorHex.accent));
        logger.info(`favicon.svg: "${letter}" in ${settings.color}`);
      },
    },
  };
}
