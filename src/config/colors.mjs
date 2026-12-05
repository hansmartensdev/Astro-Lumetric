/**
 * The accent colours as plain hex values, for the places that can't read the
 * CSS in src/styles/themes/: the favicon (drawn at build time) and the
 * browser's theme colour and share images (site.config.ts →
 * branding.colors.themeColor). Each is the colour file's `--lime` (the fill)
 * and `--on-lime` (the text on it), converted from oklch. If you change a
 * colour there, change it here too.
 */
import { settings } from './theme.config.mjs';

export const accents = {
  /** lime.css: oklch(91% 0.2 122) with oklch(18% 0.03 122) on it. */
  lime: { fill: '#ccf541', on: '#0f1405' },
  /** orange.css: oklch(62.5% 0.22 38) with oklch(18% 0.03 38) on it. */
  orange: { fill: '#ee4000', on: '#1d0d08' },
  /** violet.css: oklch(50% 0.22 295) with white on it. */
  violet: { fill: '#7235d0', on: '#ffffff' },
};

/** The site's accent (theme.config.mjs → color). */
export const colorHex = {
  accent: accents[settings.color].fill,
  onAccent: accents[settings.color].on,
};
