/**
 * Navigation & route configuration
 *
 * - `routes`: every static page and its URL slug, per locale. Used to build
 *   localized links, hreflang alternates and the [lang] pages.
 * - `navItems`: what appears in the header and footer nav, in order.
 * - `headerConfig` / `footerConfig`: header CTA and actions, footer extra links.
 *
 * Labels may be translation keys ('nav.blog') or plain text ('Pricing').
 * Astro still routes from the filesystem. This file only controls links and menus.
 */

import { settings } from './theme.config.mjs';

export interface RouteDefinition {
  /** URL path for the default locale, without slashes ('' = home). */
  path: string;
  /**
   * Translated slugs for other locales, e.g. { es: 'sobre-nosotros' }. Falls back to `path`.
   * Not available for `blog`, whose pages live in a fixed folder.
   */
  slugs?: Partial<Record<string, string>>;
  /** Set false for pages that only exist in the default locale. */
  localized?: boolean;
}

/**
 * A site has one language (theme.config.mjs → language), and its pages are
 * built at `path`. So the site's own language takes no slug: its addresses
 * are /services/, /about/… whatever the language. The slugs apply when you list
 * more languages in src/i18n/locales.mjs.
 */
const slugs = (bySlug: Record<string, string>) =>
  Object.fromEntries(Object.entries(bySlug).filter(([language]) => language !== settings.language));

export const routes = {
  home: { path: '' },
  // The customer stories, when theme.config.mjs → projects is on. The route
  // is still called `projects`; its address is /customers/.
  ...(settings.projects ? { projects: { path: 'customers', slugs: slugs({ es: 'clientes', fr: 'clients', nl: 'klanten' }) } } : {}),
  // The Pricing page (views/PricingView.astro).
  pricing: { path: 'pricing', slugs: slugs({ es: 'precios', fr: 'tarifs', nl: 'prijzen' }) },
  blog: { path: 'blog' },
  about: { path: 'about', slugs: slugs({ es: 'sobre-mi', fr: 'a-propos', nl: 'over-mij' }) },
  contact: { path: 'contact', slugs: slugs({ es: 'contacto' }) },
  // What the site does with personal data (views/PrivacyView.astro).
  privacy: { path: 'privacy', slugs: slugs({ es: 'privacidad', fr: 'confidentialite', nl: 'privacy' }) },
  search: { path: 'search', slugs: slugs({ es: 'buscar', fr: 'recherche' }) },
  // The sign-in page (views/LoginView.astro), when theme.config.mjs →
  // signIn.show is on. The header links to it beside its button.
  ...(settings.signIn.show ? { login: { path: 'login', slugs: slugs({ es: 'acceder', fr: 'connexion', nl: 'inloggen' }) } } : {}),
  // The docs and the components page, when theme.config.mjs → docs and
  // showcase are on. English only. The docs are in the header's menu, the
  // footer and the announcement bar; the components page in the footer.
  ...(settings.docs ? { docs: { path: 'docs', localized: false } } : {}),
  ...(settings.showcase ? { components: { path: 'components', localized: false } } : {}),
} satisfies Record<string, RouteDefinition>;

export type RouteId = keyof typeof routes;

export interface NavItem {
  /** Translation key or plain text */
  label: string;
  order: number;
  /** Internal route (localized automatically) */
  route?: RouteId;
  /** Any other link: an absolute path, a #hash or an external URL */
  href?: string;
  external?: boolean;
  /** A Lucide icon for the mobile menu (src/components/site/MobileMenu.astro). */
  icon?: string;
}

export const navItems: NavItem[] = [
  // The homepage's features, by their anchor.
  { label: 'nav.features', href: '/#features', order: 1, icon: 'sparkles' },
  { label: 'nav.pricing', route: 'pricing', order: 1.5, icon: 'tag' },
  ...(settings.docs ? [{ label: 'nav.docs', route: 'docs' as const, order: 2, icon: 'book-open' }] : []),
  ...(settings.projects ? [{ label: 'nav.projects', route: 'projects' as const, order: 2.2, icon: 'layers' }] : []),
  { label: 'nav.blog', route: 'blog', order: 2.5, icon: 'pen-line' },
];
// About and Contact are in the footer, and the phone menu adds Home.

export interface HeaderAction {
  icon: string;
  href: string;
  /** Translation key or plain text (used as the accessible name) */
  label: string;
  iconOnly?: boolean;
  target?: string;
  /** Extra classes on the button, e.g. to hide it on a phone. */
  class?: string;
}

/** Defaults for <Header />. Props passed to Header still win. */
export const headerConfig: {
  cta?: { label: string; href: string; target?: string };
  actions: HeaderAction[];
  /** Extra items shown before the nav, e.g. landing-page anchors */
  extraNav: NavItem[];
  /** Width where the menu replaces the phone menu: 'md' (768px), 'lg' (1024px) or 'xl'. */
  breakpoint?: 'md' | 'lg' | 'xl';
} = {
  // Seven menu items, the icons and the button fit from 1024px; narrower
  // screens get the phone menu.
  breakpoint: 'lg',
  // The button ("Start free", to theme.config.mjs → signUp) and the icons
  // (search, GitHub, Sign in) are built in src/components/site/SiteHeader.astro,
  // which passes them to Header; the phone menu uses the same button.
  actions: [],
  // No Home in the header: the logo leads home. The phone menu
  // (site/MobileMenu.astro) adds its own Home, About and Contact.
  extraNav: [],
};

/** Extra links for Velocity's simple and stacked footers. Astro Lumetric's footer
 *  (src/components/site/SiteFooter.astro) builds its own link groups. */
export const footerConfig: { extraLinks: NavItem[] } = {
  extraLinks: [],
};

export function getNavItems(): NavItem[] {
  return [...navItems].sort((a, b) => a.order - b.order);
}
