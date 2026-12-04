/**
 * The design's typeface, for what's drawn when the site builds rather than
 * by the browser: the share images (integrations/og-images.mjs) and the
 * favicon's letter (src/lib/favicon/svg.ts). Inter Tight for 'stage' and
 * Space Grotesk for 'grid' (theme.config.mjs → design), the same faces
 * astro.config.mjs gives the pages.
 *
 * The pages use the @fontsource-variable packages (WOFF2); the share images
 * and the favicon read the static @fontsource ones, because satori and
 * fontkit read WOFF. Plain JavaScript, because the build reads it outside
 * Vite's aliases.
 */
import path from 'node:path';
import { settings } from './theme.config.mjs';

/** @type {{ name: string, pkg: string }} */
export const designFont =
  settings.design === 'grid' ? { name: 'Space Grotesk', pkg: 'space-grotesk' } : { name: 'Inter Tight', pkg: 'inter-tight' };

/**
 * The Latin WOFF file of the design's face at one weight (400 to 700).
 * @param {string} root The project's folder.
 * @param {number} weight
 */
export function designFontFile(root, weight) {
  return path.join(root, `node_modules/@fontsource/${designFont.pkg}/files/${designFont.pkg}-latin-${weight}-normal.woff`);
}
