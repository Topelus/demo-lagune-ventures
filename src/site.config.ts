/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION DU SITE : Lagune Ventures (DÉMO, structure fictive)
 * ─────────────────────────────────────────────────────────────
 * Lagune Ventures n'existe pas : c'est la démo « SAE » de Kanvo Studio.
 * Coordonnées de contact : celles de Kanvo Studio (la démo est publiée pour
 * trouver des clients). Adresse postale fictive et générique.
 * Les composants (en-tête, pied de page, SEO, WhatsApp, formulaires,
 * données structurées) lisent ce fichier automatiquement.
 */

export type Locale = 'fr' | 'en';

export const site = {
  /** Nom commercial affiché partout. */
  name: 'Lagune Ventures',
  /** Raison sociale complète (mentions légales). */
  legalName: 'Lagune Ventures (structure fictive de démonstration)',
  /** Phrase d'accroche, par langue. */
  tagline: {
    fr: 'Incubateur et accélérateur de startups à Cotonou',
    en: 'Startup incubator and accelerator in Cotonou',
  },
  /** Description par défaut (balise meta), 150 à 160 caractères maximum. */
  description: {
    fr: "Lagune Ventures accompagne les startups et PME du Bénin, de l'idée à l'investissement : incubation, accélération et formations à Cotonou.",
    en: 'Lagune Ventures helps startups and SMEs in Benin grow from idea to investment: incubation, acceleration and training in Cotonou.',
  },

  /** URL publique définitive, sans barre finale (sert au sitemap et aux canoniques). */
  url: 'https://demo-sae.kanvostudio.com',

  /** Langues actives. */
  locales: ['fr', 'en'] as Locale[],
  defaultLocale: 'fr' as Locale,

  contact: {
    phone: '+2290157398522',
    phoneDisplay: '+229 01 57 39 85 22',
    whatsapp: '2290157398522',
    whatsappMessage: {
      fr: "Bonjour Kanvo Studio, j'ai vu votre démo Lagune Ventures (incubateur) et je voudrais un site comme celui-ci.",
      en: "Hello Kanvo Studio, I saw your Lagune Ventures demo (incubator) and I would like a website like this one.",
    },
    email: 'contact.kanvostudio@gmail.com',
    address: {
      street: '',
      district: 'Haie Vive',
      city: 'Cotonou',
      region: 'Littoral',
      postalCode: '',
      country: 'BJ',
    },
    geo: { lat: 6.3537, lng: 2.4012 },
    mapsUrl: 'https://maps.google.com/?q=Haie+Vive,+Cotonou',
  },

  /** Horaires (format schema.org). */
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:30', closes: '18:30' },
    { days: ['Saturday'], opens: '09:00', closes: '13:00' },
  ],
  openingHoursDisplay: {
    fr: ['Lun – Ven : 8 h 30 – 18 h 30', 'Sam : 9 h – 13 h (ateliers)'],
    en: ['Mon – Fri: 8:30am – 6:30pm', 'Sat: 9am – 1pm (workshops)'],
  },

  /** Réseaux sociaux (laisser vide pour masquer). */
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: '',
    linkedin: 'https://www.linkedin.com/',
    tiktok: '',
    youtube: 'https://www.youtube.com/',
  },

  schemaType: 'ProfessionalService',
  priceRange: '0 – 250 000 FCFA',

  /** Formulaires (Web3Forms). Vide = mode démo (aucun envoi). */
  form: {
    web3formsKey: '',
  },

  /**
   * Appel à candidatures : la date limite alimente le compte à rebours
   * (accueil et page Candidater). Heure du Bénin (UTC+1).
   */
  call: {
    cohort: '2027',
    opens: '2026-12-01T00:00:00+01:00',
    deadline: '2027-03-15T23:59:00+01:00',
  },

  ogImage: '/og-default.png',

  /** Structure fictive, pas une refonte : pas de bandeau « concept non officiel ». */
  concept: {
    enabled: false,
    realName: '',
  },

  /**
   * Démo publiée : bandeau « Site de démonstration » en haut de chaque page,
   * aucune indexation (noindex + robots.txt Disallow), pas de données structurées,
   * et tous les liens WhatsApp portent le message ci-dessus (adressé à Kanvo Studio).
   */
  demo: {
    enabled: true,
  },

  /** Crédit en pied de page (lien WhatsApp de Kanvo Studio : pas de domaine inventé). */
  credit: { name: 'Kanvo Studio', url: 'https://wa.me/2290157398522' },
} as const;

export type Site = typeof site;
