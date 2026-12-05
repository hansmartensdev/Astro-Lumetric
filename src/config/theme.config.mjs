/**
 * Astro Lumetric: the theme's own switches.
 *
 * Plain JavaScript (like src/i18n/locales.mjs), because astro.config.mjs
 * reads it through nav.config.ts while the site builds.
 *
 * Settings that turn whole parts of the site on or off. Your name, email and
 * links are in site.config.ts; the menu is in nav.config.ts.
 */
/** @type {{ language: 'en' | 'es' | 'fr' | 'nl', design: 'stage' | 'grid', color: 'lime' | 'orange' | 'violet', colorSwitch: boolean, signIn: { show: boolean, action: string }, signUp: string, projects: boolean, docs: boolean, docsGroups: [string, ...string[]], showcase: boolean, motion: boolean, newsletter: boolean, readingProgress: boolean, backToTop: boolean, comments: { enabled: boolean, provider: 'giscus' | 'artalk', giscus: { repo: string, repoId: string, category: string, categoryId: string, mapping?: 'pathname' | 'url' | 'title' | 'og:title', strict?: boolean, reactionsEnabled?: boolean, inputPosition?: 'top' | 'bottom', theme?: string, lang?: string }, artalk: { server: string, site: string, jsUrl?: string, cssUrl?: string, darkMode?: boolean | 'auto', locale?: string } }, announcement: { show: boolean, mobile: boolean, closable?: boolean, id: string, items: { href: string, key: string, icon?: string }[] } }} */
export const settings = {
  /**
   * The site's language: 'en', 'es', 'fr' or 'nl'. It sets the menus, the
   * pages, the forms, dates and <html lang>, from
   * src/i18n/translations/<language>.ts. Posts and projects are read from the
   * folder for the language: src/content/blog/<language>/ and
   * src/content/projects/<language>/. The demo's content is in English only.
   *
   * One language per site. For several at once, list them in
   * src/i18n/locales.mjs instead (Velocity's multilingual routing).
   */
  language: 'en',

  /**
   * The design: 'stage' (the default) or 'grid'. Both are the same site in
   * the same colours: near-black in dark mode, near-white in light mode, and
   * one accent (`color`) for the buttons, badges and charts.
   *
   * stage  A centred hero with a soft lime glow and the product's dashboard
   *        under it, rounded cards, Inter Tight.
   * grid   A page ruled into four columns by fine lines, a large left-aligned
   *        heading with one word on a lime block, numbered sections and
   *        cards that share their borders, Space Grotesk.
   *
   * BaseLayout puts it on <html data-design>; src/styles/theme.css holds
   * each design's rules, and astro.config.mjs loads only its font.
   */
  design: 'stage',

  /**
   * The accent colour, for the buttons, badges, highlights, charts and
   * glows, in both designs and both modes:
   *
   * lime    The default: a bright lime with dark text on it.
   * orange  Velocity's International Orange, with dark text on it.
   * violet  Astro Aurora's violet, as on Astro Rocket: a deep violet with
   *         white text on it, and a lighter violet for text in dark mode.
   *
   * BaseLayout puts it on <html data-color>; the colours are in
   * src/styles/themes/ (lime.css, with orange.css and violet.css changing
   * only the accent), and their hex values for the favicon, the browser's
   * toolbar and the share images are in src/config/colors.mjs.
   * `colorSwitch` below lets visitors try the other two.
   */
  color: 'lime',

  /**
   * Three dots in the footer for a visitor to try the three colours
   * (site/ColorSwitch.astro). The page changes at once, and the browser keeps
   * the choice (localStorage `color`) so the next page opens in it; the
   * privacy page says so while this is on. The favicon and the share images
   * stay in `color`. The demo shows it; a site of your own normally doesn't.
   */
  colorSwitch: true,

  /**
   * Sign in, for the people who use your product: a "Sign in" link in the
   * header and the phone menu, and a /login page with an email and password
   * form (views/LoginView.astro).
   *
   * `action` is the full address of your app's own sign-in endpoint, such as
   * 'https://app.example.com/session'. The form posts `email` and `password`
   * there, and the site's Content Security Policy allows that one address.
   * The site itself never sees or keeps them. Without an address ('') the
   * form sends nothing: its fields are switched off and a note says sign-in
   * isn't connected yet. `show: false` removes the link and the page.
   */
  signIn: { show: true, action: '' },

  /**
   * Sign up: the full address of your app's own sign-up page, such as
   * 'https://app.example.com/signup'. The "Start free" buttons lead there:
   * the header's and the phone menu's, the homepage hero's first button, the
   * closing bands' first button, and the Free and Growth plans. They open it
   * in the same tab. Without an address ('') they lead to the Pricing page.
   * "Compare plans" always leads to Pricing, and the last plan to Contact.
   * It's a plain link: the site sends nothing there.
   */
  signUp: '',

  /**
   * The customer stories: a /customers overview and a page per story, from
   * the files in src/content/projects/<locale>/. false builds no story pages
   * and takes Customers out of the menus.
   */
  projects: true,

  /**
   * The docs: /docs/, a page for each part of the theme, from the files in
   * src/content/docs/ (English). They're for the theme's demo: the header's
   * menu, the footer and the announcement bar link there. false builds no
   * docs pages and removes those links.
   */
  docs: true,

  /**
   * The docs' groups, in the order the sidebar shows them. Each docs page
   * names one in its `group`; a page with a group that isn't here fails the
   * build, and a group with no pages doesn't show.
   */
  docsGroups: ['Start', 'Make it yours', 'Content', 'The theme'],

  /**
   * The components page: /components, every design-system component live,
   * with its description and code from component-registry.json. For the
   * theme's demo: false builds no page in production, and `pnpm dev` still
   * shows it while you build.
   */
  showcase: true,

  /**
   * The animations (fx/Motion.astro, Rocket 2.7's system): the hero's parts
   * slide up one after another, the header drops in, and sections, cards and
   * the text of posts move into place as they scroll into view, once. Only
   * what's below the first screen waits. Visitors who ask for reduced motion
   * see no movement. false turns them off.
   */
  motion: true,

  /**
   * A thin bar in the site's colour along the top of the window that fills
   * as a reader goes through a blog post (site/ReadingProgress.astro). It
   * stands still under reduced motion. false removes it.
   */
  readingProgress: true,

  /**
   * A round button in the bottom-right corner, with a ring around it that
   * fills in the site's colour as the page scrolls; a click goes back to the
   * top (site/BackToTop.astro). It shows once the page has scrolled 400px.
   * false removes it.
   */
  backToTop: true,

  /**
   * The newsletter sign-up under each blog post. Double opt-in
   * through Resend (RESEND_API_KEY): an address is added only after its owner
   * clicks the link in the confirmation email. false removes it.
   */
  newsletter: true,

  /**
   * Comments under each blog post (site/Comments.astro), from Giscus or Artalk.
   * They load only when a reader scrolls near them, so a reader who stops
   * earlier downloads nothing from the provider. A post hides them with
   * `comments: false` in its frontmatter. The page's security policy lets in
   * the chosen provider's address only.
   *
   * enabled   true shows them, once the chosen provider's settings are filled in
   * provider  'giscus' or 'artalk'
   */
  comments: {
    enabled: false,
    provider: 'giscus',
    /**
     * Giscus keeps the comments in your GitHub repository's Discussions; a
     * reader signs in with GitHub to comment. Fill in the four values
     * https://giscus.app gives you for your repository. theme and lang empty:
     * the thread follows the site's light/dark mode and language.
     */
    giscus: {
      repo: '',
      repoId: '',
      category: '',
      categoryId: '',
      mapping: 'pathname',
      strict: false,
      reactionsEnabled: true,
      inputPosition: 'bottom',
      theme: '',
      lang: '',
    },
    /**
     * Artalk runs on your own server. `server` is its address (https:// on a
     * live site), `site` the site name you created in Artalk's dashboard.
     * jsUrl and cssUrl default to the files on your server. darkMode and
     * locale unset: the thread follows the site.
     */
    artalk: {
      server: '',
      site: '',
    },
  },

  /**
   * The bar above the header for launches and news (fx/AnnounceBar): one or
   * two announcements on a near-black strip, in both modes. Each `items` entry
   * links to `href` (a path on this site or a full URL) and takes its words from the
   * translations under `key`: .tag (a small label such as "New"), .title and
   * .text. `icon` (a Lucide name) replaces the label. Visitors can close the
   * bar, and it stays closed for this `id`: give each new announcement a new
   * id. closable: false leaves out the close button, so the bar always shows
   * and nothing is kept in the browser. Check that no announcement links to a page that's turned off, such
   * as /docs/ with docs: false. show: false removes the bar. mobile: false hides it on a phone
   * (below 640px), where the top of the screen is short; tablets and
   * desktops keep it.
   */
  announcement: {
    // The demo's bar: the product's news, and the docs.
    // Set show to false on your own site.
    show: true,
    mobile: true,
    // No close button: the demo always opens with the bar, and nothing is
    // kept in the browser.
    closable: false,
    id: 'lumetric-demo',
    items: [
      { href: 'https://github.com/hansmartensdev/Astro-Lumetric', key: 'announcement.first' },
      { href: '/docs/', key: 'announcement.docs', icon: 'book-open' },
    ],
  },
};
