import { site, type Locale } from '../site.config';

/**
 * Chemins de chaque page par langue.
 * Ajouter une page : une entrée ici + un fichier dans src/pages (et src/pages/en).
 */
export const routes = {
  home: { fr: '/', en: '/en/' },
  programs: { fr: '/programmes/', en: '/en/programs/' },
  apply: { fr: '/candidater/', en: '/en/apply/' },
  startups: { fr: '/startups/', en: '/en/startups/' },
  partners: { fr: '/partenaires/', en: '/en/partners/' },
  news: { fr: '/actualites/', en: '/en/news/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  thanks: { fr: '/merci/', en: '/en/thank-you/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof routes;

/** Liens du menu principal (dans l'ordre). Les ancres (#services) pointent vers l'accueil. */
export const nav: { key: string; href: Record<Locale, string> }[] = [
  { key: 'nav.programs', href: routes.programs },
  { key: 'nav.startups', href: routes.startups },
  { key: 'nav.partners', href: routes.partners },
  { key: 'nav.news', href: routes.news },
  { key: 'nav.contact', href: routes.contact },
];

/** Textes d'interface (pas le contenu des pages, qui reste dans chaque page). */
export const ui = {
  fr: {
    'skip': 'Aller au contenu',
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.about': 'À propos',
    'nav.programs': 'Programmes',
    'nav.startups': 'Startups',
    'nav.partners': 'Partenaires',
    'nav.news': 'Actualités',
    'nav.apply': 'Candidater',
    'cta.apply': 'Candidater',
    'cta.programs': 'Voir les programmes',
    'countdown.label': 'Clôture des candidatures dans',
    'countdown.days': 'jours',
    'countdown.hours': 'heures',
    'countdown.minutes': 'min',
    'countdown.closed': 'Les candidatures de cette cohorte sont closes. Écrivez-nous pour être prévenu de la prochaine ouverture.',
    'footer.links': 'Le site',
    'footer.demo': 'Lagune Ventures, ses startups, ses chiffres et ses partenaires sont fictifs.',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer',
    'lang.label': 'Langue',
    'lang.switch': 'English',
    'cta.whatsapp': 'Écrire sur WhatsApp',
    'cta.call': 'Appeler',
    'cta.contact': 'Nous contacter',
    'cta.directions': 'Itinéraire',
    'whatsapp.float': 'Discuter sur WhatsApp',
    'form.name': 'Nom complet',
    'form.phone': 'Téléphone / WhatsApp',
    'form.email': 'E-mail (facultatif)',
    'form.subject': 'Objet',
    'form.message': 'Votre message',
    'form.consent': "J'accepte que mes coordonnées soient utilisées pour répondre à ma demande.",
    'form.privacy': 'Voir la politique de confidentialité',
    'form.submit': 'Envoyer ma demande',
    'form.sending': 'Envoi en cours…',
    'form.success': 'Merci ! Votre message a bien été envoyé. Nous vous répondons sous 24 h ouvrées.',
    'form.error': "L'envoi a échoué. Vérifiez votre connexion ou écrivez-nous sur WhatsApp.",
    'form.demo': 'Démo : ce formulaire n’est pas encore relié à une boîte e-mail. Aucun message n’a été envoyé.',
    'form.required': 'Champ obligatoire',
    'footer.contact': 'Contact',
    'footer.hours': 'Horaires',
    'footer.follow': 'Suivez-nous',
    'footer.privacy': 'Confidentialité et mentions légales',
    'footer.rights': 'Tous droits réservés.',
    'footer.credit': 'Site de démonstration réalisé par',
    'concept.banner': 'Concept non officiel réalisé par Kanvo Studio à titre de démonstration. Ce site n’est pas le site officiel de',
  },
  en: {
    'skip': 'Skip to content',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.programs': 'Programs',
    'nav.startups': 'Startups',
    'nav.partners': 'Partners',
    'nav.news': 'News',
    'nav.apply': 'Apply',
    'cta.apply': 'Apply now',
    'cta.programs': 'See our programs',
    'countdown.label': 'Applications close in',
    'countdown.days': 'days',
    'countdown.hours': 'hours',
    'countdown.minutes': 'min',
    'countdown.closed': 'Applications for this cohort are closed. Message us to hear when the next call opens.',
    'footer.links': 'Site',
    'footer.demo': 'Lagune Ventures, its startups, figures and partners are fictional.',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'lang.label': 'Language',
    'lang.switch': 'Français',
    'cta.whatsapp': 'Chat on WhatsApp',
    'cta.call': 'Call',
    'cta.contact': 'Contact us',
    'cta.directions': 'Directions',
    'whatsapp.float': 'Chat on WhatsApp',
    'form.name': 'Full name',
    'form.phone': 'Phone / WhatsApp',
    'form.email': 'Email (optional)',
    'form.subject': 'Subject',
    'form.message': 'Your message',
    'form.consent': 'I agree that my details may be used to answer my request.',
    'form.privacy': 'Read the privacy policy',
    'form.submit': 'Send my request',
    'form.sending': 'Sending…',
    'form.success': 'Thank you! Your message has been sent. We reply within one business day.',
    'form.error': 'Sending failed. Check your connection or message us on WhatsApp.',
    'form.demo': 'Demo: this form is not connected to a mailbox yet. No message was sent.',
    'form.required': 'Required field',
    'footer.contact': 'Contact',
    'footer.hours': 'Opening hours',
    'footer.follow': 'Follow us',
    'footer.privacy': 'Privacy and legal notice',
    'footer.rights': 'All rights reserved.',
    'footer.credit': 'Demo website by',
    'concept.banner': 'Unofficial concept made by Kanvo Studio for demonstration purposes. This is not the official website of',
  },
} as const;

export type UIKey = keyof (typeof ui)['fr'];

/** Renvoie la fonction de traduction pour une langue. */
export function useTranslations(lang: Locale) {
  return (key: UIKey): string => ui[lang][key] ?? ui[site.defaultLocale][key];
}

export const isMultilingual = site.locales.length > 1;

/** Code de langue HTML / Open Graph. */
export const htmlLang: Record<Locale, string> = { fr: 'fr-BJ', en: 'en' };
export const ogLocale: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US' };

/** Lien WhatsApp avec message prérempli (encodé). */
export function whatsappLink(lang: Locale, message?: string): string {
  // Démo : chaque lien WhatsApp arrive chez Kanvo Studio, avec le message de la démo.
  const text = site.demo.enabled ? site.contact.whatsappMessage[lang] : message ?? site.contact.whatsappMessage[lang];
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
