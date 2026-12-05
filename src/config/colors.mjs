/**
 * The colours as plain hex values, for the places that can't read the CSS
 * in src/styles/themes/lime.css: the favicon (drawn at build time) and the
 * browser's theme colour and share images (site.config.ts →
 * branding.colors.themeColor). They are lime.css's lime and the dark text
 * that sits on it, converted from oklch. If you change the lime there,
 * change it here too.
 */
export const colorHex = {
  /** --lime, oklch(91% 0.2 122), and --on-lime, oklch(18% 0.03 122). */
  lime: '#ccf541',
  onLime: '#0f1405',
};
