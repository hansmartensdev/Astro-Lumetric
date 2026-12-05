/**
 * Site copy — French. A translation of en.ts: same keys, in the same order.
 * Missing keys fall back to English.
 */
import type { SiteStrings } from './en';

const fr: SiteStrings = {
  site: {
    tagline: 'Analyse produit sans cookies',
  },
  meta: {
    login: {
      title: 'Connexion',
      description: 'Connectez-vous à votre compte Lumetric.',
    },
    newsletter: {
      title: 'Confirmez votre abonnement',
      description: 'Confirmez que vous souhaitez recevoir les nouveaux articles par e-mail.',
    },
    contact: {
      title: 'Contact',
      description: "Des questions sur Lumetric, ses offres ou un essai de Growth ? Envoyez un message et recevez une réponse sous un jour ouvré.",
    },
    home: {
      title: 'Analyse produit sans cookies',
      description: "Lumetric montre où les gens quittent votre site et votre app sous forme d'entonnoirs, de cohortes et de parcours, sans cookies ni bandeau de consentement.",
    },
    pricing: {
      title: 'Tarifs',
      description: "Commencez gratuitement avec un site et 10 000 événements par mois. Chaque offre inclut les entonnoirs et les visiteurs en direct ; payez au mois ou à l'année.",
    },
  },
  announcement: {
    label: 'Annonce',
    first: {
      tag: 'Nouveau',
      title: 'Astro Lumetric',
      text: 'Un thème Astro gratuit pour un produit logiciel, en deux designs.',
    },
    docs: {
      title: 'Docs',
      text: 'Adaptez le thème en cinq minutes.',
    },
  },
  nav: {
    docs: 'Documentation',
    about: 'À propos',
    navigate: 'Navigation',
    getInTouch: 'Me contacter',
    projects: 'Clients',
    services: 'Services',
    github: 'Astro Lumetric sur GitHub',
    features: 'Fonctionnalités',
    pricing: 'Tarifs',
    startFree: 'Commencer gratuitement',
    signIn: 'Connexion',
  },
  footer: {
    /** The colour switch (site/ColorSwitch.astro). */
    colour: 'Couleur',
    colours: { lime: 'Vert citron', orange: 'Orange', violet: 'Violet' },
    backToTop: 'Retour en haut',
    creditWith: 'Réalisé avec',
    creditBy: 'par',
    work: 'Travaux',
    more: 'Plus',
    theme: 'Le thème',
    license: 'Licence',
    product: 'Produit',
  },
  form: {
    tooMany: 'Trop de tentatives depuis votre connexion. Veuillez réessayer dans une minute.',
    confirmSent:
      "Presque terminé : vérifiez votre boîte de réception et cliquez sur le lien de l'e-mail pour confirmer.",
  },
  contactMail: {
    subject: 'Message de {name} via {site}',
    via: 'Envoyé avec le formulaire de contact de {site}. Répondez à cet e-mail pour répondre.',
  },
  newsletterMail: {
    subject: 'Confirmez votre abonnement à {site}',
    intro:
      'Veuillez confirmer que vous souhaitez recevoir un e-mail de {site} à chaque nouvel article publié.',
    button: 'Confirmer mon abonnement',
    ignore:
      "Vous n'avez pas fait cette demande ? Ignorez alors cet e-mail : votre adresse ne sera pas ajoutée.",
  },
  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirmez votre abonnement',
    text: 'Cliquez sur le bouton pour confirmer que vous souhaitez recevoir les nouveaux articles par e-mail.',
    button: 'Confirmer',
    done: 'Abonnement confirmé',
    doneText: 'Merci. Vous recevrez un e-mail à chaque nouvel article publié.',
    expired:
      "Ce lien a expiré ou n'est pas valide. Abonnez-vous à nouveau sous n'importe quel article du blog pour recevoir un nouveau lien.",
    failed: "Une erreur s'est produite. Veuillez réessayer plus tard.",
    busy: 'Trop de tentatives depuis votre connexion. Veuillez réessayer dans une minute.',
    back: 'Retour au blog',
  },
  privacy: {
    badge: 'Confidentialité',
    title: 'Confidentialité',
    description: 'Ce que ce site fait de vos données personnelles, et vos droits.',
    lead: "Ce que ce site collecte, pourquoi, et ce qu'il en advient.",
    updated: 'Dernière mise à jour : {date}',
    link: 'Confidentialité',
  },
  comments: {
    title: 'Commentaires',
    requiresJs: 'Les commentaires ont besoin de JavaScript pour se charger.',
    loadError: "Les commentaires n'ont pas pu être chargés. Veuillez réessayer plus tard.",
  },
  home: {
    footerTagline: "Analyse produit sans cookies : entonnoirs, cohortes et parcours que tout le monde dans l'équipe peut lire.",
    hero: {
      badge: '2.4 · Entonnoirs par offre',
      line1: 'Voyez où les gens partent,',
      line2: 'et pourquoi ils le font.',
      lead: "Lumetric enregistre ce que font les visiteurs sur votre site et dans votre app, sans cookies, et l'affiche sous forme d'entonnoirs, de cohortes et de parcours que tout le monde dans l'équipe peut lire.",
      primary: 'Commencer gratuitement',
      secondary: 'Voir comment ça marche',
      note: "Gratuit jusqu'à 10 000 événements par mois. Sans carte bancaire.",
    },
    /** The 'grid' design's hero: its own heading, the label above it and
     *  the two figures beside the buttons. The line and buttons are `hero`'s. */
    heroGrid: {
      badge: 'Analyse produit · sans cookies',
      line1: 'Chaque visite comptée.',
      line2: 'Rien de vendu.',
      live: '1 284',
      liveLabel: 'Personnes sur le site démo',
      conversion: '3,82 %',
      conversionLabel: 'Conversion, 7 jours',
      conversionChange: '+0,6 pt',
      chart: 'Visiteurs par jour · 6 dernières semaines',
      chartTotal: '48 210 cette semaine',
      chartChange: '+12,4 %',
      weeks: ['Semaine 1', 'Semaine 2', 'Semaine 3', 'Semaine 4', 'Semaine 5', 'Cette semaine'],
    },
    /** The dashboard under the 'stage' hero (saas/AppMock.astro). */
    mock: {
      label: 'Le tableau de bord Lumetric',
      /** The demo site whose dashboard the mock shows. */
      site: 'shop.example.com',
      live: '1 284 personnes sur le site en ce moment',
      ranges: ['24h', '7d', '30d', '12m'],
      kpis: [
        { label: 'Visiteurs', value: '48 210', change: '+12,4 %' },
        { label: 'Conversion', value: '3,82 %', change: '+0,6 pt' },
        { label: 'Temps sur le site', value: '2m 41s', change: '+8 s' },
        { label: 'Taux de rebond', value: '38,1 %', change: '+1,2 pt' },
      ],
      chart: 'Visiteurs, cette semaine face à la précédente',
      funnel: 'Entonnoir de commande',
      period: '7 jours',
      steps: [
        { label: 'Page produit', value: '100 %' },
        { label: 'Ajouté au panier', value: '41 %' },
        { label: 'Commande', value: '18 %' },
        { label: 'Payé', value: '3,8 %' },
      ],
    },
    logos: {
      title: 'Utilisé par les équipes produit de',
      names: ['Northfold', 'Quaybridge', 'Larkspur', 'Tessellate', 'Fenwick & Row', 'Halcyra'],
    },
    features: {
      eyebrow: "Ce qu'on y trouve",
      title: 'Toutes les questions sur vos utilisateurs,',
      titleSoft: 'résolues sur un seul écran.',
      lead: 'Entonnoirs, cohortes, parcours et visiteurs en direct, depuis un petit script qui pèse moins de 2 kB.',
      items: [
        {
          icon: 'filter',
          title: 'Entonnoirs',
          body: "Choisissez les étapes, voyez combien de personnes atteignent chacune d'elles, et répartissez-les par offre, pays ou appareil.",
        },
        {
          icon: 'grid-3x3',
          title: 'Cohortes',
          body: 'Voyez qui revient la deuxième, la quatrième et la huitième semaine.',
        },
        {
          icon: 'radio',
          title: 'En direct',
          body: 'Qui est sur le site en ce moment, et sur quelle page.',
        },
        {
          icon: 'route',
          title: 'Parcours',
          body: "Les pages que les gens visitent avant de payer, dans l'ordre.",
        },
        {
          icon: 'cookie',
          title: 'Pas de cookies, pas de bandeau',
          body: 'Lumetric compte les visites sans cookies et ne stocke rien dans le navigateur.',
        },
        {
          icon: 'mail',
          title: 'Un e-mail chaque semaine',
          body: "Chaque lundi, la semaine en cinq chiffres, pour toute l'équipe.",
        },
      ],
    },
    privacy: {
      eyebrow: 'Confidentialité',
      title: 'Comptez les personnes,',
      titleSoft: 'pas les cookies.',
      body: "Lumetric reconnaît une visite à partir de la page, de l'heure et d'un hash qui change chaque jour. Il ne stocke jamais d'adresse IP : il n'y a donc aucun consentement à demander ni bandeau à afficher.",
      points: ['Ni cookies ni stockage local', 'Aucune adresse IP conservée', "Données conservées dans l'UE"],
      /** The card beside the text: the one line to add, and what it does. */
      snippet: 'La seule ligne à ajouter',
      rows: [
        { label: 'Cookies', value: '0' },
        { label: 'Taille du script', value: '1,8 kB' },
        { label: 'Adresses IP stockées', value: 'Aucune' },
        { label: 'Données conservées à', value: 'Frankfurt' },
      ],
    },
    steps: {
      eyebrow: 'Comment ça marche',
      title: 'Opérationnel',
      titleSoft: 'en cinq minutes.',
      items: [
        {
          title: 'Ajoutez le script',
          body: "Une ligne dans le head de votre site ou de votre app. Les visites s'affichent aussitôt.",
        },
        {
          title: 'Nommez vos objectifs',
          body: 'Une inscription, un paiement, un clic sur un bouton : choisissez les pages ou les événements qui comptent.',
        },
        {
          title: 'Lisez les entonnoirs',
          body: 'Voyez où les gens partent, par offre, pays ou appareil, et partagez la vue avec un lien.',
        },
      ],
    },
    numbers: {
      eyebrow: 'En chiffres',
      title: 'Petit script,',
      titleSoft: 'grands sites.',
      items: [
        { value: '1,8 kB', label: 'de script, chargé après la page' },
        { value: '0', label: 'cookie déposé' },
        { value: '2 ans', label: "d'historique avec Growth" },
        { value: '5 min', label: "de l'inscription à la première visite" },
      ],
    },
    pricing: {
      eyebrow: 'Tarifs',
      title: 'Commencez gratuitement,',
      titleSoft: 'payez selon votre croissance.',
      lead: "Chaque offre inclut les entonnoirs et les visiteurs en direct. Payez au mois ou à l'année, et résiliez à tout moment.",
      compare: 'Comparer les offres',
    },
    quotes: {
      eyebrow: "Ce qu'en disent les gens",
      title: 'Les équipes produit',
      titleSoft: 'le lisent chaque jour.',
      items: [
        {
          quote: "Nous avons retiré le bandeau cookies la semaine où nous sommes passés à Lumetric. Les inscriptions ont augmenté, et nous voyons toujours chaque étape de l'entonnoir.",
          name: 'Priya Natarajan',
          role: 'Responsable produit, Northfold',
        },
        {
          quote: "La vue par cohortes nous a montré que les personnes qui invitent un collègue la première semaine restent. Nous avons construit l'onboarding autour de ça.",
          name: 'Jonas Weber',
          role: 'Fondateur, Tessellate',
        },
        {
          quote: 'Nos designers lisent eux-mêmes les parcours. Plus personne ne me demande de rapport le lundi.',
          name: 'Elise Moreau',
          role: 'Responsable data, Larkspur',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions',
      titleSoft: 'et réponses.',
      items: [
        {
          question: 'Y a-t-il une offre gratuite ?',
          answer: "Oui. Free couvre un site et 10 000 événements par mois, avec les entonnoirs, les visiteurs en direct et 30 jours d'historique.",
        },
        {
          question: "Ai-je besoin d'un bandeau cookies ?",
          answer: 'Non. Lumetric ne dépose aucun cookie, ne stocke rien dans le navigateur et ne conserve aucune adresse IP.',
        },
        {
          question: "Qu'est-ce qui compte comme un événement ?",
          answer: 'Une page vue, ou un événement personnalisé que vous envoyez, comme une inscription ou un clic sur un bouton.',
        },
        {
          question: 'Puis-je résilier à tout moment ?',
          answer: 'Oui. La résiliation arrête le prochain paiement, et vos sites passent à Free.',
        },
        {
          question: 'Où sont conservées mes données ?',
          answer: "Dans l'UE, sur des serveurs à Frankfurt.",
        },
      ],
    },
    closing: {
      eyebrow: "Commencez aujourd'hui",
      title: 'Voyez votre premier entonnoir cet après-midi',
      lead: 'Ajoutez une ligne à votre site et Lumetric montre où les gens partent, sans bandeau cookies.',
      primary: 'Commencer gratuitement',
      secondary: 'Lire la documentation',
    },
  },

  /** The pictures in the features' cards (saas/Bento.astro). */
  bento: {
    funnel: ['Inscrit', 'A créé un projet', 'A invité un collègue'],
    funnelValues: ['100 %', '64 %', '29 %'],
    weeks: ['Semaine 1', 'Semaine 2', 'Semaine 4', 'Semaine 8'],
    weekValues: ['100 %', '58 %', '41 %', '33 %'],
    live: '1 284',
    liveLabel: 'Personnes, 5 dernières minutes',
    paths: ['/', '/pricing', '/signup', 'payé'],
    /** The pages in the 'grid' design's Live cell. */
    pages: ['/pricing', '/blog/funnels', '/', '/docs'],
    pageValues: ['312', '207', '188', '96'],
    cookies: 'Cookies déposés',
    storage: 'Stockage local',
    banner: 'Bandeau de consentement',
    none: 'Aucun',
    mailSubject: 'Votre semaine sur shop.example.com',
    mailRows: ['Visiteurs', 'Inscriptions', 'Conversion'],
    mailValues: ['48 210', '1 842', '3,82 %'],
  },

  plans: {
    flag: 'Le plus choisi',
    perMonth: 'par mois',
    perYear: 'par an',
    free: 'pour toujours',
    items: [
      {
        name: 'Free',
        lead: 'Pour un site et un projet personnel.',
        cta: 'Commencer gratuitement',
        monthly: '€0',
        yearly: '€0',
        features: ['1 site', '10 000 événements par mois', 'Entonnoirs et visiteurs en direct', "30 jours d'historique"],
      },
      {
        name: 'Growth',
        lead: 'Pour une équipe produit avec un site et une app.',
        cta: 'Essayer Growth pendant 14 jours',
        monthly: '€29',
        yearly: '€290',
        features: [
          '10 sites',
          '500 000 événements par mois',
          'Cohortes et parcours',
          'Événements et objectifs personnalisés',
          "Un e-mail hebdomadaire pour l'équipe",
          "2 ans d'historique",
        ],
      },
      {
        name: 'Scale',
        lead: 'Pour les entreprises aux nombreux produits.',
        cta: 'Prendre contact',
        monthly: '€99',
        yearly: '€990',
        features: [
          'Sites illimités',
          "5 millions d'événements par mois",
          'Tout ce que contient Growth',
          'Authentification unique (SSO)',
          'Export vers votre entrepôt de données',
        ],
      },
    ],
  },

  pricingPage: {
    badge: 'Tarifs',
    line1: 'Des offres qui grandissent',
    line2: 'avec votre produit',
    lead: "Commencez gratuitement avec un site et 10 000 événements par mois. Chaque offre inclut les entonnoirs et les visiteurs en direct ; payez au mois ou à l'année et résiliez quand vous voulez.",
    billing: 'Facturation',
    monthly: 'Mensuel',
    yearly: 'Annuel',
    yearlyNote: '2 mois offerts',
    closing: {
      eyebrow: 'Pas encore sûr ?',
      title: 'Essayez Growth gratuitement pendant 14 jours',
      lead: 'Toutes les fonctions de Growth pendant 14 jours. À la fin, choisissez une offre ou restez sur Free.',
      primary: "Commencer l'essai",
      secondary: 'Poser une question',
    },
    /** The table under the plans: one row per feature, one column per plan
     *  (free, growth, scale). '+' shows a check, '-' a dash. */
    compare: {
      eyebrow: 'Comparer',
      title: 'Ce que comprend chaque offre',
      feature: 'Fonctionnalité',
      included: 'Inclus',
      notIncluded: 'Non inclus',
      rows: [
        { label: 'Sites et apps', free: '1', growth: '10', scale: 'Illimités' },
        { label: 'Événements par mois', free: '10 000', growth: '500 000', scale: '5 millions' },
        { label: 'Historique', free: '30 jours', growth: '2 ans', scale: '2 ans' },
        { label: 'Entonnoirs et visiteurs en direct', free: '+', growth: '+', scale: '+' },
        { label: "Sans cookies, données conservées dans l'UE", free: '+', growth: '+', scale: '+' },
        { label: 'Cohortes et parcours', free: '-', growth: '+', scale: '+' },
        { label: 'Événements et objectifs personnalisés', free: '-', growth: '+', scale: '+' },
        { label: "Un e-mail hebdomadaire pour l'équipe", free: '-', growth: '+', scale: '+' },
        { label: "Membres de l'équipe", free: '1', growth: '10', scale: 'Illimités' },
        { label: 'Authentification unique (SSO)', free: '-', growth: '-', scale: '+' },
        { label: 'Export vers votre entrepôt de données', free: '-', growth: '-', scale: '+' },
      ],
    },
  },

  closingContact: {
    eyebrow: "Commencez aujourd'hui",
    title: 'Votre premier site est gratuit',
    lead: 'Ajoutez une ligne à votre site et voyez votre premier entonnoir cet après-midi.',
    primary: 'Commencer gratuitement',
    secondary: 'Poser une question',
    points: ["Gratuit jusqu'à 10 000 événements", 'Sans carte bancaire', 'Pas de bandeau cookies'],
  },
  projectsPage: {
    readMore: 'Lire l\'histoire',
    /** The gallery in a story's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'galerie',
      slide: 'image',
      position: '{n} sur {total}',
      previous: 'Image précédente',
      next: 'Image suivante',
      choose: 'Choisir une image',
      goTo: "Aller à l'image {n}",
      label: '{title} : images',
    },
    title: 'Clients',
    description: 'Comment équipes produit, boutiques et studios utilisent Lumetric : histoires de clients.',
    heroBadge: 'Histoires de clients',
    heroDescription: "Comment équipes produit, boutiques et studios découvrent où les gens partent, et ce qu'ils ont changé.",
    tags: 'Histoires par sujet',
    pageTitle: 'Clients — Page {page}',
    pageDescription: 'Page {page} sur {total} — comment équipes produit, boutiques et studios utilisent Lumetric.',
    pageBadge: 'Page {page} sur {total}',
    pagination: 'Plus de pages d\'histoires',
    tagTitle: '#{tag} — Clients',
    tagDescription: 'Histoires de clients sur « {tag} ».',
    tagBadge: 'Sujet',
    tagCountOne: '{count} histoire sur « {tag} ».',
    tagCountOther: '{count} histoires sur « {tag} ».',
    tagBackToAll: 'Retour à toutes les histoires',
    empty: 'Aucune histoire.',
    back: 'Retour aux clients',
    more: 'Plus d\'histoires',
    allProjects: 'Toutes les histoires',
    facts: 'À propos du client',
    client: 'Client',
    category: 'Type',
    year: 'Client depuis',
    services: 'Utilise',
    visit: 'Voir le site',
    code: 'Voir le code',
    cta: {
      badge: 'Commencez aujourd\'hui',
      heading: 'Votre premier site est gratuit',
      lead: 'Ajoutez une ligne à votre site et voyez votre premier entonnoir cet après-midi.',
      primary: 'Commencer gratuitement',
      secondary: 'Poser une question',
    },
    closing: {
      heading: 'Votre premier site est gratuit',
      lead: 'Ajoutez une ligne à votre site et voyez votre premier entonnoir cet après-midi.',
    },
    categories: {
      all: 'Tous',
      agency: 'Agence',
      shop: 'Boutique en ligne',
      software: 'Logiciel',
    },
  },
  /** The floating bar under a post (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Partager cet article',
    share: 'Partager',
    copy: 'Copier le lien',
    copied: 'Le lien a été copié.',
    shareOn: 'Partager sur {network}',
  },
  docsPage: {
    allPages: 'Toutes les pages de la documentation',
    allPagesNav: 'Documentation, toutes les pages',
    pager: 'Page précédente et suivante',
    previous: 'Précédent',
    next: 'Suivant',
    copy: 'Copier',
    copied: 'Copié',
    copyLabel: 'Copier le code',
  },
  blogPage: {
    readMore: 'Lire l\'article',
    description:
      "Le blog d'Astro Lumetric : des guides pratiques pour installer, configurer et construire avec le thème.",
    heroBadge: 'Tous les articles',
    heroDescription:
      "Tout ce qu'il faut savoir sur Astro Lumetric, expliqué dans des guides pratiques.",
    featured: 'À la une',
    allPosts: 'Tous les articles',
    newestPosts: 'Articles les plus récents',
    pageTitle: 'Blog — Page {page}',
    pageDescription:
      'Page {page} sur {total} — des guides pratiques pour installer, configurer et construire avec Astro Lumetric.',
    pageBadge: 'Page {page} sur {total}',
    pagination: "Plus de pages d'articles",
    tags: 'Articles par thème',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Articles avec le tag « {tag} ».',
    tagBadge: 'Tag',
    tagCountOne: '{count} article avec le tag « {tag} ».',
    tagCountOther: '{count} articles avec le tag « {tag} ».',
    tagBackToAll: 'Retour à tous les articles',
    empty: 'Aucun article trouvé.',
    toc: 'Sur cette page',
    cta: {
      badge: 'Démarrer',
      heading: 'Nouveau sur Astro Lumetric ?',
      lead: 'Le premier guide installe le thème, le lance sur votre ordinateur et le met en ligne.',
      button: 'Lire le guide',
    },
    categories: {
      all: 'Tous',
      product: 'Produit',
      engineering: 'Ingénierie',
      writing: 'Rédaction',
    },
  },
  about: {
    title: 'À propos',
    description: "Pourquoi Lumetric existe, les principes qu'il suit et comment il a grandi.",
    hero: {
      badge: 'À propos de Lumetric',
      line1: 'Des analyses que',
      line2: 'tout le monde peut lire',
      lead: "Lumetric est né comme la page qu'une petite équipe produit avait créée pour elle-même. Aujourd'hui, des équipes produit de toutes tailles l'utilisent pour voir où les gens partent.",
    },
    story: {
      eyebrow: "L'histoire",
      title: 'Une question, chaque lundi',
      body: [
        "En 2022, une équipe de quatre personnes a créé une app pour réserver des salles de répétition. Chaque lundi, quelqu'un demandait où les gens abandonnaient l'inscription, et chaque lundi la réponse prenait une matinée dans un tableur.",
        "Elle a donc créé une page qui montrait l'inscription sous forme d'entonnoir, comptée sans cookies pour que l'app n'ait pas besoin de bandeau. Des amis dans d'autres start-up l'ont ensuite demandée à leur tour.",
        "Aujourd'hui, Lumetric compte les visites de sites et d'apps de toutes tailles, conserve ses données à Frankfurt et ne dépose toujours aucun cookie.",
      ],
      factsIntro: 'Lumetric en chiffres',
      facts: [
        { value: '5', label: "Minutes de l'inscription à la première visite" },
        { value: '30', label: "Jours d'historique avec l'offre gratuite" },
        { icon: 'server', label: 'Données conservées à Frankfurt' },
        { icon: 'cookie', label: 'Ni cookies ni bandeau' },
      ],
    },
    values: {
      eyebrow: 'Ses principes',
      title: 'Trois règles pour chaque fonction',
      items: [
        { icon: 'eye-off', title: 'Des personnes, pas des profils', body: "Lumetric compte ce que font les visiteurs, jamais qui ils sont : ni cookies, ni adresses IP, ni profils d'un site à l'autre." },
        { icon: 'book-open', title: 'Lisible par tous', body: 'Chaque vue est un entonnoir, une cohorte ou un parcours avec des libellés clairs : un designer peut la lire sans demander de rapport.' },
        { icon: 'download', title: 'Vos données restent à vous', body: 'Chaque événement se télécharge en CSV, et supprimer un compte supprime ses données.' },
      ],
    },
    timeline: {
      eyebrow: 'Parcours',
      title: 'Comment Lumetric a grandi',
      items: [
        { year: '2022', title: 'Une page pour une équipe', body: "L'entonnoir d'inscription d'une app de réservation, compté sans cookies." },
        { year: '2023', title: 'Ouvert à tous', body: "L'offre Free a rendu un site gratuit, pour toujours." },
        { year: '2024', title: 'Cohortes et parcours', body: 'Qui revient, et quelles pages les gens visitent avant de payer.' },
        { year: '2026', title: 'Lumetric 2.4', body: "Des entonnoirs par offre, et un e-mail hebdomadaire pour toute l'équipe." },
      ],
    },
  },
  /** The sign-in page (views/LoginView.astro). */
  login: {
    eyebrow: 'Bon retour',
    title: 'Connexion',
    lead: "Utilisez l'adresse e-mail et le mot de passe de votre inscription.",
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    submit: 'Se connecter',
    noAccount: 'Pas encore de compte ?',
    startFree: 'Commencer gratuitement',
    notConnected: "La connexion n'est pas encore reliée sur ce site : ce formulaire n'envoie rien.",
  },

  contact: {
    hero: {
      badge: 'Contact',
      title: 'Posez une question',
      description: "Sur les offres, un essai de Growth ou autre chose. Envoyez un message et vous recevrez une réponse sous un jour ouvré.",
    },
    form: {
      title: 'Votre message',
      submit: 'Envoyer le message',
      success: 'Merci, votre message est parti. Vous recevrez une réponse sous un jour ouvré.',
      nameLabel: 'Votre nom',
      emailLabel: 'Adresse e-mail',
      namePlaceholder: 'Jeanne Dupont',
      emailPlaceholder: 'jeanne@exemple.fr',
      subjectPlaceholder: 'Une question sur les offres',
      messagePlaceholder: 'Que voulez-vous savoir ?',
    },
    map: {
      ariaLabel: "Carte indiquant l'emplacement de {name}",
      placeholderTitle: 'Emplacement',
    },
    other: {
      title: 'Autres canaux',
      lead: "Vous préférez l'e-mail ou GitHub ? Choisissez ce qui vous convient.",
      email: 'E-mail',
      emailNote: 'Pour toute question',
      socialNote: 'Suivre les nouveautés',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      hours: 'Réponse sous un jour ouvré, du lundi au vendredi',
    },
  },
  // The search page's line and its field: the whole site, not only articles.
  search: {
    description: 'Recherchez sur ce site.',
    placeholder: 'Rechercher sur ce site…',
    topicsBadge: 'Sujets',
    topicsTitle: 'Parcourir par sujet',
    topicsLead: 'De quoi parlent les articles et les histoires de clients.',
    filterLabel: 'Afficher',
    filterAll: 'Tout',
    filterPosts: 'Articles',
    filterProjects: 'Histoires',
    filterPages: 'Pages',
    typePost: 'Article',
    typeProject: 'Histoire',
    typePage: 'Page',
  },
  notFound: {
    title: 'Page introuvable',
    description: "La page que vous cherchez n'existe pas.",
    heading: "Cette page n'est pas là",
    text: "La page que vous cherchez a été déplacée, supprimée ou n'a jamais existé.",
    backHome: "Retour à l'accueil",
    browseBlog: 'Parcourir le blog',
    quickLinks: 'Liens rapides :',
  },
};

export default fr;
