/**
 * Favicon generation — the SVG half.
 *
 * The brand mark is the first letter of the site name on a rounded square.
 * Historically it was emitted as an SVG `<text>` element relying on a
 * web font. Search-engine crawlers (and other renderers) do not load
 * external fonts, so the letter never drew and Google fell back to its default
 * globe icon in the SERP. The letter is outlined to a real vector `<path>`
 * instead, in the design's typeface at weight 700 (src/config/design-font.mjs,
 * read from its @fontsource package when the site builds), so the SVG is
 * self-contained and matches the logo badge.
 *
 * This file imports nothing native, but it is still not workerd-safe: it
 * reads the font file from disk and parses it with fontkit, neither
 * of which exists there without `nodejs_compat`. So it belongs in the build
 * hook alongside `raster.ts`, not in a route — as a route it emitted a 0-byte
 * favicon on Cloudflare while the build reported success.
 *
 * `sharp` still lives in `raster.ts` and must stay there. Keeping the halves
 * apart — with no barrel re-exporting both — is what stops a layout pulling a
 * native module into every page, which is how #600 happened.
 */
// fontkit ships no type declarations; declare the minimal surface we use.
// @ts-expect-error - no types published for fontkit
import * as fontkit from 'fontkit';
import { readFileSync } from 'node:fs';
import { designFontFile } from '../../config/design-font.mjs';

interface Glyph {
  bbox: { minX: number; minY: number; maxX: number; maxY: number };
  path: { toSVG(): string };
}
interface Font {
  hasGlyphForCodePoint(codePoint: number): boolean;
  glyphForCodePoint(codePoint: number): Glyph;
}

// Parse the font once and reuse it.
let cachedFont: Font | null = null;
function getFont(): Font {
  if (!cachedFont) {
    const buf = readFileSync(designFontFile(process.cwd(), 700));
    cachedFont = (fontkit as { create(buf: Buffer): Font }).create(buf);
  }
  return cachedFont;
}

/** Fraction of the icon the glyph's bounding box should occupy. */
const GLYPH_FILL = 0.6;
/** Corner rounding as a fraction of the icon size. */
const CORNER_RADIUS = 0.1667;

/**
 * Build a self-contained favicon SVG: a rounded square filled with `bgColor`
 * and the outlined `letter` in `fgColor`, centred. Falls back to an empty
 * square if the font's Latin file has no glyph for the character.
 */
export function buildFaviconSvg(
  letter: string,
  bgColor: string,
  fgColor = '#ffffff',
  size = 48,
  bgColorTo?: string
): string {
  const rx = (size * CORNER_RADIUS).toFixed(2);
  // Astro Rocket: with a second colour the square runs from one to the
  // other, top left to bottom right, as the logo badge in the header does.
  const fill = bgColorTo ? 'url(#g)' : bgColor;
  const defs = bgColorTo
    ? `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bgColor}"/><stop offset="1" stop-color="${bgColorTo}"/></linearGradient></defs>`
    : '';
  const rect = `${defs}<rect width="${size}" height="${size}" rx="${rx}" fill="${fill}"/>`;

  const font = getFont();
  const codePoint = letter.codePointAt(0);
  if (codePoint === undefined || !font.hasGlyphForCodePoint(codePoint)) {
    console.warn(
      `[favicon] No glyph for "${letter}" in the design's Latin font file. ` +
        `Emitting a plain square; set branding.logo.letter to false and use ` +
        `your own public/favicon.svg instead.`
    );
    return wrapSvg(size, rect);
  }

  const glyph = font.glyphForCodePoint(codePoint);
  const { minX, minY, maxX, maxY } = glyph.bbox;
  const bw = maxX - minX;
  const bh = maxY - minY;

  const target = size * GLYPH_FILL;
  const scale = target / Math.max(bw, bh);
  const scaledW = bw * scale;
  const scaledH = bh * scale;

  // Map font units (y-up, baseline at 0) into the SVG viewBox (y-down),
  // centring the glyph's bounding box within the square.
  const translateX = (size - scaledW) / 2 - minX * scale;
  const translateY = maxY * scale + (size - scaledH) / 2;
  const matrix = `matrix(${scale} 0 0 ${-scale} ${translateX} ${translateY})`;

  const path = `<path transform="${matrix}" d="${glyph.path.toSVG()}" fill="${fgColor}"/>`;
  return wrapSvg(size, rect + path);
}

/**
 * Astro Rocket: the badge with a Lucide icon instead of a letter (the rocket,
 * while the site still has the theme's own name). `nodes` is the icon's
 * drawing from the `lucide` package (24 by 24, stroked), centred in the
 * square at the size the letter would have.
 */
export function buildFaviconIconSvg(
  nodes: [string, Record<string, string | number>][],
  bgColor: string,
  fgColor = '#ffffff',
  size = 48,
  bgColorTo?: string
): string {
  const rx = (size * CORNER_RADIUS).toFixed(2);
  const fill = bgColorTo ? 'url(#g)' : bgColor;
  const defs = bgColorTo
    ? `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bgColor}"/><stop offset="1" stop-color="${bgColorTo}"/></linearGradient></defs>`
    : '';
  const rect = `${defs}<rect width="${size}" height="${size}" rx="${rx}" fill="${fill}"/>`;
  const scale = (size * GLYPH_FILL) / 24;
  const offset = (size - 24 * scale) / 2;
  const parts = nodes
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`)
    .join('');
  const icon =
    `<g transform="translate(${offset} ${offset}) scale(${scale})" fill="none" stroke="${fgColor}" ` +
    `stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${parts}</g>`;
  return wrapSvg(size, rect + icon);
}

function wrapSvg(size: number, inner: string): string {
  return (
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" ` +
    `xmlns="http://www.w3.org/2000/svg">${inner}</svg>`
  );
}
