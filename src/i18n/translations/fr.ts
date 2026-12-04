/**
 * Site copy — French. A translation of en.ts: same keys, in the same order.
 * Missing keys fall back to English.
 */
import type { SiteStrings } from './en';

const fr: SiteStrings = {
  site: {
    tagline: 'Disponibilité, vitesse et visiteurs de vos sites',
  },
  meta: {
    newsletter: {
      title: 'Confirmez votre abonnement',
      description: 'Confirmez que vous souhaitez recevoir les nouveaux articles par e-mail.',
    },
    contact: {
      title: 'Contact',
      description: "Des questions sur Flightdeck, ses formules ou un essai pour votre agence ? Envoyez un message et recevez une réponse sous un jour ouvré.",
    },
    home: {
      title: 'Disponibilité, vitesse et visites de vos sites',
      description: 'Flightdeck vérifie vos sites toutes les 30 secondes, mesure leur rapidité pour les vrais visiteurs et vous prévient dès que quelque chose casse.',
    },
    pricing: {
      title: 'Tarifs',
      description: "Commencez gratuitement avec un site. Chaque formule comprend les vérifications et les alertes ; payez au mois ou à l'année.",
    },
  },
  announcement: {
    label: 'Annonce',
    first: {
      tag: 'Nouveau',
      title: 'Flightdeck 2.0',
      text: 'Des alertes dans Slack, et une page de statut pour chaque site.',
    },
    docs: {
      title: 'Docs',
      text: 'Configurez votre premier site en cinq minutes.',
    },
  },
  nav: {
    docs: 'Documentation',
    about: 'À propos',
    navigate: 'Navigation',
    getInTouch: 'Me contacter',
    projects: 'Clients',
    services: 'Services',
    github: 'Astro Flightdeck sur GitHub',
    features: 'Fonctionnalités',
    pricing: 'Tarifs',
    startFree: 'Commencer gratuitement',
  },
  footer: {
    /** The colour switch (site/ColorSwitch.astro). */
    colour: 'Couleur',
    colours: { blue: 'Bleu', violet: 'Violet' },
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
      "Ce lien a expiré ou n'est pas valide. Abonnez-vous à nouveau en bas de n'importe quelle page pour recevoir un nouveau lien.",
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
    footerTagline: 'Disponibilité, vitesse et visites de tous les sites dont vous vous occupez, sur une seule page.',
    hero: {
      badge: 'Nouveau : alertes dans Slack',
      line1: 'Sachez que vos sites sont',
      line2: 'en ligne, rapides et trouvés',
      lead: 'Flightdeck vérifie vos sites toutes les 30 secondes, mesure leur rapidité pour les vrais visiteurs et vous prévient dès que quelque chose casse.',
      primary: 'Commencer gratuitement',
      secondary: 'Voir comment ça marche',
      note: 'Gratuit pour un site. Sans carte bancaire.',
    },
    mock: {
      label: 'Le tableau de bord de Flightdeck',
      site: 'Northwind',
      sub: '4 sites · vérifiés toutes les 30 secondes depuis 12 régions',
      d30: '30 jours',
      d7: '7 jours',
      h24: '24 heures',
      uptime: 'Disponibilité, 30 jours',
      response: 'Temps de réponse',
      visitors: 'Visiteurs',
      vitals: 'Web Vitals',
      passing: 'Réussi',
      chartVisitors: 'Visiteurs',
      chartResponse: 'Temps de réponse par jour',
    },
    logos: {
      title: 'Utilisé par les équipes de',
      names: ['Northwind', 'Lumora', 'Peakline', 'Fernhill', 'Harbour', 'Quanta'],
    },
    features: {
      eyebrow: 'Fonctionnalités',
      title: 'Tout sur vos sites, sur une seule page',
      lead: "Disponibilité, vitesse et visites, c'était trois outils. Flightdeck les réunit côte à côte, par site et par client.",
      items: [
        {
          icon: 'activity',
          title: 'Disponibilité toutes les 30 secondes',
          body: "Des vérifications depuis douze régions, pour qu'un réseau lent ne vous réveille jamais la nuit.",
        },
        {
          icon: 'gauge',
          title: 'Core Web Vitals',
          body: "LCP, INP et CLS mesurés chez les vrais visiteurs, par page, avec l'écart depuis la semaine dernière.",
        },
        {
          icon: 'bell-ring',
          title: 'Des alertes là où vous êtes',
          body: "E-mail, Slack ou webhook, avec la première erreur et la région d'où elle vient.",
        },
        {
          icon: 'users',
          title: 'Des visites sans cookies',
          body: 'Pages, sources et pays, comptés sans cookies ni bandeau.',
        },
        {
          icon: 'globe',
          title: 'Une page de statut par site',
          body: 'Une page publique pour vos clients, sur votre propre domaine, mise à jour toute seule.',
        },
        {
          icon: 'file-text',
          title: 'Des rapports mensuels',
          body: 'Un PDF par client avec disponibilité, vitesse et visites, envoyé le premier du mois.',
        },
      ],
    },
    alerts: {
      eyebrow: 'Alertes',
      title: 'Soyez prévenu avant',
      titleHighlight: 'votre client',
      body: "Quand un site ne répond plus, Flightdeck vérifie à nouveau depuis deux autres régions. L'alerte ne part que si elles sont d'accord, avec l'erreur, la région et un lien vers la vérification.",
      points: [
        'Confirmé depuis trois régions',
        'Heures de silence pour chacun',
        'Une seconde alerte une fois réparé',
      ],
      items: [
        {
          title: 'api.northwind.io est hors ligne',
          detail: '502 Bad Gateway · Francfort, Londres, Virginie',
          time: '09:41',
        },
        {
          title: 'shop.northwind.io est lent',
          detail: 'LCP 3,8 s sur /checkout · avant 1,9 s',
          time: '09:12',
        },
        {
          title: 'api.northwind.io est de retour',
          detail: 'Hors ligne pendant 4 minutes',
          time: '09:45',
        },
      ],
    },
    steps: {
      eyebrow: 'Comment ça marche',
      title: 'Prêt en cinq minutes',
      items: [
        {
          title: 'Ajoutez votre site',
          body: "Collez l'adresse. Flightdeck commence à le vérifier aussitôt.",
        },
        {
          title: 'Ajoutez une ligne',
          body: 'Le script pour les Web Vitals et les visites pèse 1 ko, sans cookies.',
        },
        {
          title: 'Choisissez vos alertes',
          body: 'Décidez qui est prévenu de quoi, et où : e-mail, Slack ou webhook.',
        },
      ],
    },
    numbers: {
      eyebrow: 'En chiffres',
      title: 'Le web vérifié, jour et nuit',
      items: [
        {
          value: '12',
          label: 'régions',
        },
        {
          value: '2,880',
          label: 'vérifications par jour et par site',
        },
        {
          value: '1 kB',
          label: 'de script, sans cookies',
        },
        {
          value: '30 s',
          label: 'entre deux vérifications',
        },
      ],
    },
    pricing: {
      eyebrow: 'Tarifs',
      title: 'Commencez gratuitement, évoluez au besoin',
      lead: "Chaque formule comprend les vérifications et les alertes. Payez au mois ou à l'année, et résiliez quand vous voulez.",
      compare: 'Comparer les formules',
    },
    quotes: {
      eyebrow: "Ce qu'on en dit",
      title: "Des studios et des boutiques l'utilisent chaque jour",
      items: [
        {
          quote: 'Nous avions trois outils de surveillance et un tableur. Maintenant nous avons une page par client, et les clients la lisent eux-mêmes.',
          name: 'Mara Jensen',
          role: 'Responsable de studio, Fernhill',
        },
        {
          quote: 'Les Web Vitals par page nous ont montré le gabarit qui ralentissait toute la boutique. Corrigé en un après-midi.',
          name: 'Tom Okafor',
          role: 'Développeur, Peakline',
        },
        {
          quote: "La page de statut a répondu à nos clients avant qu'ils nous écrivent. Rien que pour ça, la formule est rentable.",
          name: 'Lina Berg',
          role: 'Fondatrice, Harbour',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions et réponses',
      items: [
        {
          question: 'Y a-t-il une formule gratuite ?',
          answer: 'Oui. Starter est gratuit pour un site, avec une vérification toutes les cinq minutes et des alertes par e-mail.',
        },
        {
          question: 'Faut-il un bandeau cookies pour compter les visites ?',
          answer: 'Non. Flightdeck compte les visites sans cookies et sans rien enregistrer dans le navigateur.',
        },
        {
          question: 'Puis-je résilier à tout moment ?',
          answer: 'Oui. La résiliation arrête le prochain paiement, et vos sites passent sur Starter.',
        },
        {
          question: 'Où sont conservées mes données ?',
          answer: "Dans l'UE, sur des serveurs à Francfort et à Amsterdam.",
        },
      ],
    },
    closing: {
      eyebrow: "Commencez aujourd'hui",
      title: 'Vos sites surveillés pendant que vous dormez',
      lead: 'Flightdeck vérifie vos sites depuis douze régions et vous prévient dès que l\'un d\'eux tombe.',
      primary: 'Commencer gratuitement',
      secondary: 'Lire la documentation',
    },
  },

  /** The pictures in the features' cards (saas/Bento.astro). */
  bento: {
    topPages: 'Pages les plus vues cette semaine',
    visitors: 'Visiteurs',
    statusAll: 'Tout fonctionne',
    parts: ['Site web', 'API', 'Paiement'],
    alertDown: 'api.northwind.io ne répond plus',
    alertDetail: 'Pas de réponse après 10 s, depuis Francfort et Ashburn',
    alertUp: 'api.northwind.io répond de nouveau après 4 min',
    alertNow: 'maintenant',
    reportTitle: 'Northwind, novembre',
    reportRows: ['Disponibilité', 'LCP, médiane', 'Visiteurs'],
  },

  plans: {
    flag: 'Le plus choisi',
    perMonth: 'par mois',
    perYear: 'par an',
    free: 'pour toujours',
    items: [
      {
        name: 'Starter',
        lead: 'Pour un site et un projet perso.',
        cta: 'Commencer gratuitement',
        monthly: '€0',
        yearly: '€0',
        features: ['1 site', 'Vérification toutes les 5 minutes', 'Alertes par e-mail', "7 jours d'historique"],
      },
      {
        name: 'Team',
        lead: 'Pour un studio avec quelques sites clients.',
        cta: 'Essayer Team 14 jours',
        monthly: '€19',
        yearly: '€190',
        features: [
          '10 sites',
          'Vérification toutes les 30 secondes',
          'Alertes Slack et e-mail',
          'Web Vitals et visites',
          'Une page de statut par site',
          "1 an d'historique",
        ],
      },
      {
        name: 'Agency',
        lead: 'Pour les agences qui gèrent beaucoup de sites.',
        cta: 'Me contacter',
        monthly: '€59',
        yearly: '€590',
        features: [
          '50 sites',
          "Tout ce qu'offre Team",
          'Pages de statut sur votre domaine',
          'Rapports pour les clients',
          'Membres illimités',
        ],
      },
    ],
  },

  pricingPage: {
    badge: 'Tarifs',
    line1: 'Des formules simples,',
    line2: 'sans surprises',
    lead: "Commencez gratuitement avec un site. Chaque formule comprend les vérifications et les alertes ; payez au mois ou à l'année et résiliez quand vous voulez.",
    billing: 'Facturation',
    monthly: 'Mensuel',
    yearly: 'Annuel',
    yearlyNote: '2 mois offerts',
    closing: {
      eyebrow: 'Pas encore sûr ?',
      title: 'Essayez Team gratuitement pendant 14 jours',
      lead: 'Toutes les fonctions de Team pendant 14 jours. À la fin, choisissez une formule ou restez sur Starter.',
      primary: "Commencer l'essai",
      secondary: 'Poser une question',
    },
    compare: {
      eyebrow: 'Comparer',
      title: 'Ce que comprend chaque formule',
      feature: 'Fonctionnalité',
      included: 'Inclus',
      notIncluded: 'Non inclus',
      rows: [
        {
          label: 'Sites',
          starter: '1',
          team: '10',
          agency: '50',
        },
        {
          label: 'Délai entre deux vérifications',
          starter: '5 minutes',
          team: '30 secondes',
          agency: '30 secondes',
        },
        {
          label: 'Régions',
          starter: '3',
          team: '12',
          agency: '12',
        },
        {
          label: 'Alertes par e-mail',
          starter: '+',
          team: '+',
          agency: '+',
        },
        {
          label: 'Slack et webhooks',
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
          label: 'Visites sans cookies',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Pages de statut',
          starter: '-',
          team: '1 par site',
          agency: '1 par site',
        },
        {
          label: 'Pages de statut sur votre domaine',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'Rapports mensuels pour les clients',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'Historique',
          starter: '7 jours',
          team: '1 an',
          agency: '2 ans',
        },
        {
          label: "Membres de l'équipe",
          starter: '1',
          team: '5',
          agency: 'Illimités',
        },
      ],
    },
  },

  closingContact: {
    eyebrow: "Commencez aujourd'hui",
    title: 'Votre premier site est gratuit',
    lead: 'Ajoutez un site en une minute et voyez sa disponibilité, sa vitesse et ses visiteurs.',
    primary: 'Commencer gratuitement',
    secondary: 'Poser une question',
    points: ['Gratuit pour un site', 'Sans carte bancaire', 'Prêt en cinq minutes'],
    panel: {
      status: 'Tout fonctionne',
      period: '30 derniers jours',
      sites: [
        { name: 'northwind.io', uptime: '100%' },
        { name: 'api.northwind.io', uptime: '99.98%' },
        { name: 'shop.northwind.io', uptime: '99.99%' },
      ],
    },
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
    description: 'Comment studios, boutiques et équipes logicielles utilisent Flightdeck : histoires de clients.',
    heroBadge: 'Histoires de clients',
    heroDescription: 'Comment studios, boutiques et équipes logicielles gardent leurs sites en ligne et rapides.',
    tags: 'Histoires par sujet',
    pageTitle: 'Clients — Page {page}',
    pageDescription: 'Page {page} sur {total} — comment studios, boutiques et équipes logicielles utilisent Flightdeck.',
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
      lead: 'Ajoutez un site en une minute et voyez sa disponibilité, sa vitesse et ses visiteurs.',
      primary: 'Commencer gratuitement',
      secondary: 'Poser une question',
    },
    closing: {
      heading: 'Votre premier site est gratuit',
      lead: 'Ajoutez un site en une minute et voyez sa disponibilité, sa vitesse et ses visiteurs.',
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
      "Le blog d'Astro Flightdeck : des guides pratiques pour installer, configurer et construire avec le thème.",
    heroBadge: 'Tous les articles',
    heroDescription:
      "Tout ce qu'il faut savoir sur Astro Flightdeck, expliqué dans des guides pratiques.",
    featured: 'À la une',
    allPosts: 'Tous les articles',
    newestPosts: 'Articles les plus récents',
    pageTitle: 'Blog — Page {page}',
    pageDescription:
      'Page {page} sur {total} — des guides pratiques pour installer, configurer et construire avec Astro Flightdeck.',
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
      heading: 'Nouveau sur Astro Flightdeck ?',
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
    description: "Pourquoi Flightdeck existe, les principes qu'il suit et comment il a grandi.",
    hero: {
      badge: 'À propos de Flightdeck',
      line1: 'Fait par des gens qui',
      line2: "s'occupent de sites web",
      lead: "Flightdeck est né comme l'outil dont une petite agence web avait besoin pour les sites de ses clients. Aujourd'hui, il surveille les sites d'équipes de toutes tailles.",
    },
    story: {
      eyebrow: "L'histoire",
      title: 'Trois outils sur une seule page',
      body: [
        "En 2023, une petite agence s'occupait de quarante sites clients avec trois outils : un pour la disponibilité, un pour la vitesse et un pour les visiteurs. Un site en panne voulait dire vérifier les trois.",
        "Flightdeck les a mis côte à côte, par site et par client, et a envoyé une seule alerte avec tout dedans. Les clients de l'agence l'ont ensuite demandé à leur tour.",
        "Aujourd'hui, Flightdeck vérifie les sites depuis douze régions, héberge ses données dans l'UE et compte les visiteurs sans cookies.",
      ],
      factsIntro: 'Flightdeck en chiffres',
      facts: [
        { value: '12', label: 'Régions qui vérifient vos sites' },
        { value: '30', label: 'Secondes entre deux vérifications' },
        { icon: 'server', label: "Données hébergées dans l'UE" },
        { icon: 'cookie', label: 'Ni cookies ni bandeau' },
      ],
    },
    values: {
      eyebrow: 'Ses principes',
      title: 'Trois règles pour chaque fonction',
      items: [
        { icon: 'bell-off', title: 'Des alertes calmes', body: "Une alerte ne part que lorsque deux régions confirment qu'un site est en panne : un réseau lent ne réveille jamais personne la nuit." },
        { icon: 'shield-check', title: 'La vie privée des visiteurs', body: "Les visiteurs sont comptés sans cookies et sans conserver leurs adresses : un site n'a pas besoin de bandeau de cookies pour cela." },
        { icon: 'download', title: 'Vos données restent à vous', body: 'Chaque vérification et chaque visite se téléchargent en CSV, et supprimer un compte supprime ses données.' },
      ],
    },
    timeline: {
      eyebrow: 'Parcours',
      title: 'Comment Flightdeck a grandi',
      items: [
        { year: '2023', title: 'Une agence, quarante sites', body: "Disponibilité, vitesse et visiteurs sur une page, faite pour les clients de l'agence." },
        { year: '2024', title: 'Ouvert à tous', body: 'La formule Starter a rendu un site gratuit, pour toujours.' },
        { year: '2025', title: 'Pages de statut', body: 'Une page publique par site, sur le domaine du site.' },
        { year: '2026', title: 'Flightdeck 2.0', body: 'Des alertes dans Slack, des rapports mensuels pour les clients et des vérifications depuis douze régions.' },
      ],
    },
  },
  contact: {
    hero: {
      badge: 'Contact',
      title: 'Posez une question',
      description: "Sur les formules, un essai pour votre agence ou autre chose. Envoyez un message et vous recevrez une réponse sous un jour ouvré.",
    },
    form: {
      title: 'Votre message',
      submit: 'Envoyer le message',
      success: 'Merci, votre message est parti. Vous recevrez une réponse sous un jour ouvré.',
      nameLabel: 'Votre nom',
      emailLabel: 'Adresse e-mail',
      namePlaceholder: 'Jeanne Dupont',
      emailPlaceholder: 'jeanne@exemple.fr',
      subjectPlaceholder: 'Une question sur les formules',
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
    heading: 'On dirait que vous vous êtes égaré',
    text: "La page que vous cherchez a été déplacée, supprimée ou n'a jamais existé.",
    backHome: "Retour à l'accueil",
    browseBlog: 'Parcourir le blog',
    quickLinks: 'Liens rapides :',
  },
};

export default fr;
