/**
 * Site copy — English (default locale).
 *
 * This file is yours: upgrades never overwrite it. Put page copy here and use
 * it with `const t = useTranslations(locale); t('home.hero.line1')`.
 * Any key from src/i18n/ui.ts can also be overridden here.
 *
 * Other locales live next to this file (es.ts, fr.ts, …). Missing keys fall
 * back to English.
 */
const en = {
  site: {
    tagline: 'Uptime, speed and visitors for your sites',
  },

  meta: {
    login: {
      title: 'Sign in',
      description: 'Sign in to your Lumetric account.',
    },
    newsletter: {
      title: 'Confirm your subscription',
      description: 'Confirm that you want new posts by email.',
    },
    contact: {
      title: 'Contact',
      description: 'Questions about Flightdeck, its plans or a trial for your agency? Send a message and get an answer within one working day.',
    },
    home: {
      title: 'Uptime, speed and visitors for your sites',
      description: 'Flightdeck checks your sites every 30 seconds, measures how fast they feel to real visitors, and tells you the moment something breaks.',
    },
    pricing: {
      title: 'Pricing',
      description: 'Start free with one site. Every plan has uptime checks and alerts; pay per month or per year.',
    },
  },

  announcement: {
    label: 'Announcement',
    /** The demo's bar: switch it off in theme.config.mjs → announcement.show. */
    first: {
      tag: 'New',
      title: 'Astro Lumetric',
      text: 'A free Astro theme for a software product, in two designs.',
    },
    docs: {
      title: 'Docs',
      text: 'Make the theme yours in five minutes.',
    },
  },

  nav: {
    docs: 'Docs',
    about: 'About',
    navigate: 'Navigate',
    getInTouch: 'Get in touch',
    projects: 'Customers',
    services: 'Services',
    github: 'Astro Flightdeck on GitHub',
    features: 'Features',
    pricing: 'Pricing',
    startFree: 'Start free',
    signIn: 'Sign in',
  },

  footer: {
    /** The colour switch (site/ColorSwitch.astro). */
    colour: 'Colour',
    colours: { blue: 'Blue', violet: 'Violet' },
    backToTop: 'Back to top',
    /** The credit beside the copyright: "Built with Astro Flightdeck by Hans Martens".
     *  It links to the theme and to its maker; MIT lets you remove it. */
    creditWith: 'Built with',
    creditBy: 'by',
    work: 'Work',
    /** The column with About, Blog and Contact. */
    more: 'More',
    /** The demo's column with the theme's links (theme.config.mjs → showcase). */
    theme: 'The theme',
    license: 'License',
    product: 'Product',
  },

  /**
   * The forms' own messages, beside Velocity's under `form` in src/i18n/ui.ts
   * (patterns/ContactForm.astro, patterns/NewsletterForm.astro).
   */
  form: {
    tooMany: 'Too many attempts from your connection. Please try again in a minute.',
    confirmSent: 'Almost done: check your inbox and click the link in the email to confirm.',
  },

  /** The email a contact form message arrives in (src/lib/resend.ts). {name}, {site}. */
  contactMail: {
    subject: 'Message from {name} via {site}',
    via: 'Sent with the contact form on {site}. Reply to answer.',
  },

  /** The email that confirms a newsletter signup (src/lib/resend.ts). {site}. */
  newsletterMail: {
    subject: 'Confirm your subscription to {site}',
    intro: 'Please confirm that you want an email from {site} when a new post is published.',
    button: 'Confirm my subscription',
    ignore: "Didn't ask for this? Then ignore this email: your address won't be added.",
  },

  /** The page the confirmation link opens (views/NewsletterView.astro). */
  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirm your subscription',
    text: 'Click the button to confirm that you want new posts by email.',
    button: 'Confirm',
    done: 'Subscription confirmed',
    doneText: "Thanks. You'll get an email when a new post is published.",
    expired: "This link has expired or isn't valid. Subscribe again in the footer of any page to get a new link.",
    failed: 'Something went wrong. Please try again later.',
    busy: 'Too many attempts from your connection. Please try again in a minute.',
    back: 'To the blog',
  },

  /** The privacy page (views/PrivacyView.astro); its text is in src/i18n/privacy/. */
  privacy: {
    badge: 'Privacy',
    title: 'Privacy',
    description: 'What this website does with your personal data, and your rights.',
    lead: 'What this website collects, why, and what happens to it.',
    updated: 'Last updated: {date}',
    link: 'Privacy',
  },

  /** Comments under a post (site/Comments.astro). */
  comments: {
    title: 'Comments',
    requiresJs: 'The comments need JavaScript to load.',
    loadError: "The comments couldn't be loaded. Please try again later.",
  },

  // With theme.config.mjs → pricing off, the closing band uses these.
  home: {
    footerTagline: 'Product analytics without cookies: funnels, cohorts and paths anyone on the team can read.',
    hero: {
      badge: '2.4 · Funnels by plan',
      line1: 'See where people leave,',
      line2: 'and why they do.',
      lead: 'Lumetric records what visitors do on your site and in your app, without cookies, and shows it as funnels, cohorts and paths anyone on the team can read.',
      primary: 'Start free',
      secondary: 'See how it works',
      note: 'Free up to 10,000 events a month. No card needed.',
    },
    /** The 'grid' design's hero: its own heading, the label above it and
     *  the two figures beside the buttons. The line and buttons are `hero`'s. */
    heroGrid: {
      badge: 'Product analytics · no cookies',
      line1: 'Every visit counted.',
      line2: 'Nothing sold.',
      live: '1,284',
      liveLabel: 'People on the demo site now',
      conversion: '3.82%',
      conversionLabel: 'Conversion, 7 days',
      conversionChange: '+0.6 pt',
      chart: 'Visitors per day · last 6 weeks',
      chartTotal: '48,210 this week',
      chartChange: '+12.4%',
      weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'This week'],
    },
    /** The dashboard under the 'stage' hero (saas/AppMock.astro). */
    mock: {
      label: 'The Lumetric dashboard',
      /** The demo site whose dashboard the mock shows. */
      site: 'shop.example.com',
      live: '1,284 people on the site now',
      ranges: ['24h', '7d', '30d', '12m'],
      kpis: [
        { label: 'Visitors', value: '48,210', change: '+12.4%' },
        { label: 'Conversion', value: '3.82%', change: '+0.6 pt' },
        { label: 'Time on site', value: '2m 41s', change: '+8 s' },
        { label: 'Bounce rate', value: '38.1%', change: '+1.2 pt' },
      ],
      chart: 'Visitors, this week against last',
      funnel: 'Checkout funnel',
      period: '7 days',
      steps: [
        { label: 'Product page', value: '100%' },
        { label: 'Added to cart', value: '41%' },
        { label: 'Checkout', value: '18%' },
        { label: 'Paid', value: '3.8%' },
      ],
    },
    logos: {
      title: 'Used by product teams at',
      names: ['Northfold', 'Quaybridge', 'Larkspur', 'Tessellate', 'Fenwick & Row', 'Halcyra'],
    },
    features: {
      eyebrow: "What's in it",
      title: 'Every question about your users,',
      titleSoft: 'answered on one screen.',
      lead: 'Funnels, cohorts, paths and live visitors, from one small script that weighs less than 2 kB.',
      items: [
        {
          icon: 'filter',
          title: 'Funnels',
          body: 'Pick the steps, see how many people reach each one, and split them by plan, country or device.',
        },
        {
          icon: 'grid-3x3',
          title: 'Cohorts',
          body: 'See who comes back in week two, week four and week eight.',
        },
        {
          icon: 'radio',
          title: 'Live',
          body: "Who's on the site right now, and on which page.",
        },
        {
          icon: 'route',
          title: 'Paths',
          body: 'The pages people visit on their way to paying, in order.',
        },
        {
          icon: 'cookie',
          title: 'No cookies, no banner',
          body: 'Lumetric counts visits without cookies and stores nothing in the browser.',
        },
        {
          icon: 'mail',
          title: 'A weekly email',
          body: 'Every Monday, the week in five figures, for everyone on the team.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privacy',
      title: 'Count people,',
      titleSoft: 'not cookies.',
      body: 'Lumetric works out a visit from the page, the time and a hash that changes every day. It never stores an IP address, so there is nothing to ask consent for and no banner to show.',
      points: ['No cookies or local storage', 'No IP addresses kept', 'Data kept in the EU'],
      /** The card beside the text: the one line to add, and what it does. */
      snippet: 'The one line to add',
      rows: [
        { label: 'Cookies', value: '0' },
        { label: 'Script size', value: '1.8 kB' },
        { label: 'IP addresses stored', value: 'None' },
        { label: 'Data kept in', value: 'Frankfurt' },
      ],
    },
    steps: {
      eyebrow: 'How it works',
      title: 'Up and running',
      titleSoft: 'in five minutes.',
      items: [
        {
          title: 'Add the script',
          body: 'One line in the head of your site or app. Visits start showing at once.',
        },
        {
          title: 'Name your goals',
          body: 'A sign-up, a payment, a click on a button: pick the pages or events that count.',
        },
        {
          title: 'Read the funnels',
          body: 'See where people leave, split by plan, country or device, and share the view with a link.',
        },
      ],
    },
    numbers: {
      eyebrow: 'In numbers',
      title: 'Small script,',
      titleSoft: 'large sites.',
      items: [
        { value: '1.8 kB', label: 'script, loaded after the page' },
        { value: '0', label: 'cookies set' },
        { value: '2 yrs', label: 'of history on Growth' },
        { value: '5 min', label: 'from sign-up to first visit' },
      ],
    },
    pricing: {
      eyebrow: 'Pricing',
      title: 'Start free,',
      titleSoft: 'pay as you grow.',
      lead: 'Every plan has funnels and live visitors. Pay per month or per year, and cancel at any time.',
      compare: 'Compare the plans',
    },
    quotes: {
      eyebrow: 'What people say',
      title: 'Product teams',
      titleSoft: 'read it every day.',
      items: [
        {
          quote: 'We dropped the cookie banner the week we moved to Lumetric. Sign-ups went up, and we still see every step of the funnel.',
          name: 'Priya Natarajan',
          role: 'Head of product, Northfold',
        },
        {
          quote: 'The cohort view showed us that people who invite a teammate in week one stay. We built the onboarding around it.',
          name: 'Jonas Weber',
          role: 'Founder, Tessellate',
        },
        {
          quote: 'Our designers read the paths themselves now. Nobody asks me for a report on Monday any more.',
          name: 'Elise Moreau',
          role: 'Data lead, Larkspur',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions',
      titleSoft: 'and answers.',
      items: [
        {
          question: 'Is there a free plan?',
          answer: 'Yes. Free covers one site and 10,000 events a month, with funnels, live visitors and 30 days of history.',
        },
        {
          question: 'Do I need a cookie banner?',
          answer: 'No. Lumetric sets no cookies, stores nothing in the browser and keeps no IP addresses.',
        },
        {
          question: 'What counts as an event?',
          answer: 'A page view, or a custom event you send, such as a sign-up or a click on a button.',
        },
        {
          question: 'Can I cancel at any time?',
          answer: 'Yes. Cancelling stops the next payment, and your sites move to Free.',
        },
        {
          question: 'Where is my data kept?',
          answer: 'In the EU, on servers in Frankfurt.',
        },
      ],
    },
    closing: {
      eyebrow: 'Start today',
      title: 'See your first funnel this afternoon',
      lead: 'Add one line to your site and Lumetric shows where people leave, without a cookie banner.',
      primary: 'Start free',
      secondary: 'Read the docs',
    },
  },

  /** The pictures in the features' cards (saas/Bento.astro). */
  bento: {
    funnel: ['Signed up', 'Created a project', 'Invited a teammate'],
    funnelValues: ['100%', '64%', '29%'],
    weeks: ['Week 1', 'Week 2', 'Week 4', 'Week 8'],
    weekValues: ['100%', '58%', '41%', '33%'],
    live: '1,284',
    liveLabel: 'People in the last 5 minutes',
    paths: ['/', '/pricing', '/signup', 'paid'],
    /** The pages in the 'grid' design's Live cell. */
    pages: ['/pricing', '/blog/funnels', '/', '/docs'],
    pageValues: ['312', '207', '188', '96'],
    cookies: 'Cookies set',
    storage: 'Local storage',
    banner: 'Consent banner',
    none: 'None',
    mailSubject: 'Your week on shop.example.com',
    mailRows: ['Visitors', 'Sign-ups', 'Conversion'],
    mailValues: ['48,210', '1,842', '3.82%'],
  },

  plans: {
    flag: 'Most chosen',
    perMonth: 'a month',
    perYear: 'a year',
    free: 'for ever',
    items: [
      {
        name: 'Free',
        lead: 'For one site and a side project.',
        cta: 'Start free',
        monthly: '€0',
        yearly: '€0',
        features: ['1 site', '10,000 events a month', 'Funnels and live visitors', '30 days of history'],
      },
      {
        name: 'Growth',
        lead: 'For a product team with a site and an app.',
        cta: 'Try Growth for 14 days',
        monthly: '€29',
        yearly: '€290',
        features: [
          '10 sites',
          '500,000 events a month',
          'Cohorts and paths',
          'Custom events and goals',
          'A weekly email for the team',
          '2 years of history',
        ],
      },
      {
        name: 'Scale',
        lead: 'For companies with many products.',
        cta: 'Get in touch',
        monthly: '€99',
        yearly: '€990',
        features: [
          'Unlimited sites',
          '5 million events a month',
          'Everything in Growth',
          'Single sign-on',
          'Export to your warehouse',
        ],
      },
    ],
  },

  pricingPage: {
    badge: 'Pricing',
    line1: 'Simple plans,',
    line2: 'no surprises',
    lead: 'Start free with one site. Every plan has uptime checks and alerts; pay per month or per year and cancel at any time.',
    billing: 'Billing',
    monthly: 'Monthly',
    yearly: 'Yearly',
    yearlyNote: '2 months free',
    closing: {
      eyebrow: 'Not sure yet?',
      title: 'Try Team free for 14 days',
      lead: 'Every feature of Team for 14 days. At the end, choose a plan or stay on Starter.',
      primary: 'Start the trial',
      secondary: 'Ask a question',
    },
    compare: {
      eyebrow: 'Compare',
      title: 'What each plan includes',
      feature: 'Feature',
      included: 'Included',
      notIncluded: 'Not included',
      rows: [
        {
          label: 'Sites',
          starter: '1',
          team: '10',
          agency: '50',
        },
        {
          label: 'Time between checks',
          starter: '5 minutes',
          team: '30 seconds',
          agency: '30 seconds',
        },
        {
          label: 'Regions',
          starter: '3',
          team: '12',
          agency: '12',
        },
        {
          label: 'Email alerts',
          starter: '+',
          team: '+',
          agency: '+',
        },
        {
          label: 'Slack and webhooks',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Core Web Vitals',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Visitors without cookies',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Status pages',
          starter: '-',
          team: '1 per site',
          agency: '1 per site',
        },
        {
          label: 'Status pages on your own domain',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'Monthly client reports',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'History',
          starter: '7 days',
          team: '1 year',
          agency: '2 years',
        },
        {
          label: 'Team members',
          starter: '1',
          team: '5',
          agency: 'Unlimited',
        },
      ],
    },
  },

  /** The closing band at the foot of most pages (fx/ClosingCta.astro): the
   *  first button goes to Pricing, the second to Contact. */
  closingContact: {
    eyebrow: 'Start today',
    title: 'Your first site is free',
    lead: 'Add a site in a minute and see its uptime, speed and visitors.',
    primary: 'Start free',
    secondary: 'Ask a question',
    /** Three short points under the buttons. */
    points: ['Free for one site', 'No card needed', 'Set up in five minutes'],
    /** The status panel beside the text (decorative): the demo's sites and
     *  their uptime, as on the homepage's dashboard. */
    panel: {
      status: 'All checks passing',
      period: 'Last 30 days',
      sites: [
        { name: 'northwind.io', uptime: '100%' },
        { name: 'api.northwind.io', uptime: '99.98%' },
        { name: 'shop.northwind.io', uptime: '99.99%' },
      ],
    },
  },

  /** The projects overview and a project's page (views/ProjectsIndexView.astro,
   *  views/ProjectView.astro): Rocket 2.7's text. */
  projectsPage: {
    readMore: 'Read the story',
    /** The gallery in a story's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'gallery',
      slide: 'slide',
      position: '{n} of {total}',
      previous: 'Previous picture',
      next: 'Next picture',
      choose: 'Choose a picture',
      goTo: 'Go to picture {n}',
      label: '{title}: pictures',
    },
    title: 'Customers',
    description: 'How studios, shops and software teams use Flightdeck: customer stories.',
    heroBadge: 'Customer stories',
    heroDescription: 'How studios, shops and software teams keep their sites up and fast.',
    tags: 'Stories by topic',
    pageTitle: 'Customers — Page {page}',
    pageDescription: 'Page {page} of {total} — how studios, shops and software teams use Flightdeck.',
    pageBadge: 'Page {page} of {total}',
    pagination: 'More pages of stories',
    tagTitle: '#{tag} — Customers',
    tagDescription: 'Customer stories about "{tag}".',
    tagBadge: 'Topic',
    tagCountOne: '{count} story about "{tag}".',
    tagCountOther: '{count} stories about "{tag}".',
    tagBackToAll: 'Back to all stories',
    empty: 'No stories found.',
    back: 'Back to Customers',
    more: 'More stories',
    allProjects: 'All stories',
    facts: 'About the customer',
    client: 'Customer',
    category: 'Kind',
    year: 'Customer since',
    services: 'Uses',
    visit: 'Visit the site',
    code: 'View the code',
    cta: {
      badge: 'Start today',
      heading: 'Your first site is free',
      lead: 'Add a site in a minute and see its uptime, speed and visitors.',
      primary: 'Start free',
      secondary: 'Ask a question',
    },
    closing: {
      heading: 'Your first site is free',
      lead: 'Add a site in a minute and see its uptime, speed and visitors.',
    },
    categories: {
      all: 'All',
      agency: 'Agency',
      shop: 'Online shop',
      software: 'Software',
    },
  },

  /** The blog overview, its pages and tag pages, and a post's page
   *  (views/BlogIndexView.astro, layouts/BlogLayout.astro): Rocket 2.7's text. */
  /** The floating bar under a post (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Share this post',
    share: 'Share',
    copy: 'Copy the link',
    copied: 'The link was copied.',
    shareOn: 'Share on {network}',
  },
  docsPage: {
    allPages: 'All docs pages',
    allPagesNav: 'Docs, all pages',
    pager: 'Previous and next page',
    previous: 'Previous',
    next: 'Next',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: 'Copy the code',
  },
  blogPage: {
    readMore: 'Read the post',
    description: 'The Astro Flightdeck blog: practical guides to setting up, configuring, and building with the theme.',
    heroBadge: 'All posts',
    heroDescription: 'Everything you need to know about Astro Flightdeck, explained in practical guides.',
    featured: 'Featured',
    allPosts: 'All posts',
    newestPosts: 'Newest posts',
    pageTitle: 'Blog — Page {page}',
    pageDescription: 'Page {page} of {total} — practical guides to setting up, configuring, and building with Astro Flightdeck.',
    pageBadge: 'Page {page} of {total}',
    pagination: 'More pages of posts',
    tags: 'Posts by topic',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Posts tagged "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} post tagged "{tag}".',
    tagCountOther: '{count} posts tagged "{tag}".',
    tagBackToAll: 'Back to all posts',
    empty: 'No posts found.',
    toc: 'On this page',
    cta: {
      badge: 'Get started',
      heading: 'New to Astro Flightdeck?',
      lead: 'The first guide installs the theme, runs it on your computer and puts it online.',
      button: 'Read the guide',
    },
    categories: {
      all: 'All',
      product: 'Product',
      engineering: 'Engineering',
      writing: 'Writing',
    },
  },

  /** The About page (views/AboutView.astro): the product's story, its
   *  figures, what it holds to and its timeline. The demo's are examples. */
  about: {
    title: 'About',
    description: 'Why Flightdeck exists, what it holds to, and how it grew.',
    hero: {
      badge: 'About Flightdeck',
      line1: 'Made by people who',
      line2: 'look after websites',
      lead: 'Flightdeck started as the tool a small web agency needed for its own client sites. Now it watches sites for teams of every size.',
    },
    story: {
      eyebrow: 'The story',
      title: 'Three tools became one page',
      /** One paragraph each; add or remove lines as you like. */
      body: [
        'In 2023 a small agency looked after forty client sites with three tools: one for uptime, one for speed and one for visitors. A broken site meant checking all three.',
        'Flightdeck put the three side by side, per site and per client, and sent one alert with everything in it. The agency\'s clients asked for it next.',
        'Today Flightdeck checks sites from twelve regions, hosts its data in the EU, and counts visitors without cookies.',
      ],
      factsIntro: 'Flightdeck in numbers',
      /** `value` counts up; `icon` (a Lucide name) shows an icon instead. */
      facts: [
        { value: '12', label: 'Regions checking your sites' },
        { value: '30', label: 'Seconds between checks' },
        { icon: 'server', label: 'Data hosted in the EU' },
        { icon: 'cookie', label: 'No cookies, no banner' },
      ],
    },
    values: {
      eyebrow: 'What it holds to',
      title: 'Three rules for every feature',
      items: [
        { icon: 'bell-off', title: 'Calm alerts', body: 'An alert goes out only when two regions agree a site is down, so a slow network never wakes anyone at night.' },
        { icon: 'shield-check', title: 'Visitors\' privacy', body: 'Visitors are counted without cookies and without storing their addresses, so a site needs no cookie banner for it.' },
        { icon: 'download', title: 'Your data stays yours', body: 'Every check and every visit can be downloaded as CSV, and deleting an account deletes its data.' },
      ],
    },
    timeline: {
      eyebrow: 'Timeline',
      title: 'How Flightdeck grew',
      items: [
        { year: '2023', title: 'One agency, forty sites', body: 'Uptime, speed and visitors on one page, built for the agency\'s own clients.' },
        { year: '2024', title: 'Open to everyone', body: 'The Starter plan made one site free, for good.' },
        { year: '2025', title: 'Status pages', body: 'A public page per site, on the site\'s own domain.' },
        { year: '2026', title: 'Flightdeck 2.0', body: 'Alerts in Slack, monthly reports for clients, and checks from twelve regions.' },
      ],
    },
  },

  /** The Contact page (views/ContactView.astro): the form beside the other
   *  channels. One person answers, so it never says "we". */
  /** The sign-in page (views/LoginView.astro). */
  login: {
    eyebrow: 'Welcome back',
    title: 'Sign in',
    lead: 'Use the email address and password you signed up with.',
    email: 'Email address',
    password: 'Password',
    submit: 'Sign in',
    noAccount: 'No account yet?',
    startFree: 'Start free',
    notConnected: "Sign-in isn't connected on this site yet, so this form sends nothing.",
  },

  contact: {
    hero: {
      badge: 'Contact',
      title: 'Ask a question',
      description: 'About the plans, a trial for your agency, or anything else. Send a message and you\'ll get an answer within one working day.',
    },
    form: {
      title: 'Your message',
      submit: 'Send message',
      success: 'Thanks, your message is on its way. You\'ll get an answer within one working day.',
      nameLabel: 'Your name',
      emailLabel: 'Email address',
      namePlaceholder: 'Jane Doe',
      emailPlaceholder: 'jane@example.com',
      subjectPlaceholder: 'A question about the plans',
      messagePlaceholder: 'What would you like to know?',
    },
    map: {
      ariaLabel: 'Map showing {name} location',
      placeholderTitle: 'Location',
    },
    other: {
      title: 'Other channels',
      lead: 'Prefer email or GitHub? Pick whichever works best.',
      email: 'Email',
      emailNote: 'For anything',
      socialNote: 'Follow along',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      hours: 'Answers within one working day, Monday to Friday',
    },
  },
  // The search page's line and its field: the whole site, not only articles.
  search: {
    description: 'Search this site.',
    placeholder: 'Search this site…',
    topicsBadge: 'Topics',
    topicsTitle: 'Browse by topic',
    topicsLead: 'What the posts and the customer stories are about.',
    filterLabel: 'Show',
    filterAll: 'All',
    filterPosts: 'Posts',
    filterProjects: 'Stories',
    filterPages: 'Pages',
    typePost: 'Post',
    typeProject: 'Story',
    typePage: 'Page',
  },
  /** The 404 page, in sentence case (Velocity's ui.ts has Title Case). */
  notFound: {
    title: 'Page not found',
    description: "The page you're looking for doesn't exist.",
    heading: "Looks like you've drifted off course",
    text: "The page you're looking for has been moved, deleted or never existed.",
    backHome: 'Back to home',
    browseBlog: 'Browse the blog',
    quickLinks: 'Quick links:',
  },
};

export type SiteStrings = typeof en;
export default en;
