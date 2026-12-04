/**
 * The mark in the logo badge and the favicon (site/Monogram.astro,
 * integrations/favicon.mjs).
 *
 * While the site still has the theme's own name, the badge shows Lucide's
 * `chart-no-axes-column`, the theme's mark. As soon as `name` in site.config.ts is your own,
 * it shows the first letter of your name instead. Plain JavaScript, so the
 * favicon integration can read it too.
 */

/** The theme's own name, as in site.config.ts when you start. */
export const THEME_NAME = 'Astro Lumetric';

/** The theme's mark: a Lucide icon, by its name and its export in `lucide`. */
export const THEME_ICON = 'chart-no-axes-column';
export const THEME_ICON_EXPORT = 'ChartNoAxesColumn';

/** True while the site's name is still the theme's. */
export function showsThemeMark(name) {
  return name.trim() === THEME_NAME;
}
