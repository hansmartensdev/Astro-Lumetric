import { SITE_URL, GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION } from 'astro:env/server';
import { settings } from './theme.config.mjs';
import { colorHex } from './colors.mjs';

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  socialLinks: string[];
  twitter?: {
    site: string;
    creator: string;
  };
  verification?: {
    google?: string;
    bing?: string;
  };
  /**
   * Branding configuration
   * Logo files: Replace SVGs in src/assets/branding/
   * Favicon: Replace in public/favicon.svg
   */
  /**
   * Theme for visitors who haven't chosen one with the toggle: 'system' follows
   * their operating system (the default), 'light' or 'dark' fixes it.
   */
  defaultTheme?: 'system' | 'light' | 'dark';
  /**
   * Prerender a same-site page in Chromium when a visitor hovers or presses a
   * link to it (speculation rules), so it opens instantly. Off by default:
   * prerendered pages run their scripts before anyone sees them. Google
   * Analytics and Tag Manager wait until the page is shown, but other
   * analytics, ad pixels and call-tracking tags may count a visit that never
   * happened. Check the tags your site loads before turning this on. Astro's
   * hover prefetch stays on either way. Mark a link with data-no-prerender to
   * leave it out.
   */
  speculation?: 'off' | 'prerender';
  branding: {
    /** Logo alt text for accessibility */
    logo: {
      alt: string;
      /** true: the first letter of `name` in a badge (logo and favicon); a
       *  gauge while `name` is still "Astro Flightdeck".
       *  false: your own logo files from src/assets/branding/ and your own
       *  public/favicon.svg. */
      letter: boolean;
    };
    /** Favicon path (lives in public/) */
    favicon: {
      svg: string;
    };
    /** Theme colors for manifest and browser UI */
    colors: {
      /** Browser toolbar color (hex) */
      themeColor: string;
      /** PWA splash screen background (hex) */
      backgroundColor: string;
    };
  };
}

const siteConfig: SiteConfig = {
  name: 'Astro Flightdeck',
  description: 'A free Astro 7 theme for a software product: a homepage, pricing, docs and a blog.',
  url: SITE_URL || 'https://astro-flightdeck.vercel.app',
  // The demo opens in dark mode; visitors can still switch with the toggle
  defaultTheme: 'dark',
  author: 'Hans Martens',
  // Where contact messages go, shown on the contact and privacy pages: the
  // demo's runs on Hans's own address. Replace it with your own
  email: 'hello@hansmartens.dev',
  // Your profiles (GitHub, LinkedIn, …): used for schema.org sameAs and the contact page
  socialLinks: ['https://github.com/hansmartensdev', 'https://www.linkedin.com/in/hansmartensdev/'],
  // Twitter metadata - update with your actual handles or remove
  // twitter: {
  //   site: '@yourhandle',
  //   creator: '@yourhandle',
  // },
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
    bing: BING_SITE_VERIFICATION,
  },
  // Branding. The logo is the first letter of `name` in a badge in the
  // site's colour, and so is the favicon (drawn when the site builds).
  // While `name` is still "Astro Flightdeck" the badge shows a gauge instead. For
  // your own logo: set `letter` to false, put your SVG files in
  // src/assets/branding/ (logo-full.svg and logo-full-dark.svg, with the
  // name in them) and your own icon in public/favicon.svg.
  branding: {
    logo: {
      alt: 'Astro Flightdeck',
      letter: true,
    },
    favicon: {
      svg: '/favicon.svg',
    },
    colors: {
      // The site's colour (theme.config.mjs → color), for the browser and the share images.
      themeColor: colorHex[settings.color][600],
      backgroundColor: '#ffffff',
    },
  },
};

export default siteConfig;
