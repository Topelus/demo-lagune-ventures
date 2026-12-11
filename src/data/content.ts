/**
 * Contenu de la démo Lagune Ventures (FR + EN).
 * TOUT EST FICTIF : structure, startups, chiffres, partenaires, événements.
 * Aucun nom de vrai bailleur, d'entreprise ou de personne réelle.
 */
import type { Locale } from '../site.config';

type T = Record<Locale, string>;

/* ───────────── Chiffres clés ───────────── */
export const stats: { value: T; label: T }[] = [
  { value: { fr: '84', en: '84' }, label: { fr: 'startups accompagnées depuis 2019', en: 'startups supported since 2019' } },
  { value: { fr: '1,3 Md', en: '2.1 M' }, label: { fr: 'FCFA levés par nos startups', en: 'USD raised by our startups' } },
  { value: { fr: '620', en: '620' }, label: { fr: 'emplois directs créés', en: 'direct jobs created' } },
  { value: { fr: '41 %', en: '41%' }, label: { fr: "d'entreprises dirigées par des femmes", en: 'women-led companies' } },
];

/* ───────────── Secteurs ───────────── */
export const sectors = {
  agritech: { fr: 'Agritech', en: 'Agritech' },
  fintech: { fr: 'Fintech', en: 'Fintech' },
  sante: { fr: 'Santé', en: 'Health' },
  education: { fr: 'Éducation', en: 'Education' },
  energie: { fr: 'Énergie', en: 'Energy' },
  commerce: { fr: 'Commerce et logistique', en: 'Retail and logistics' },
} as const;
export type Sector = keyof typeof sectors;

/* ───────────── Programmes ───────────── */
export type ProgramId = 'incubation' | 'acceleration' | 'formations';
export interface Program {
  id: ProgramId;
  icon: string;
  name: T;
  kicker: T;
  duration: T;
  forWho: T;
  summary: T;
  benefits: Record<Locale, string[]>;
  price: T;
}
export const programs: Program[] = [
  {
    id: 'incubation',
    icon: 'sprout',
    name: { fr: 'Incubation « Germe »', en: '“Germe” Incubation' },
    kicker: { fr: "De l'idée aux premiers clients", en: 'From idea to first customers' },
    duration: { fr: '6 mois · 12 startups par cohorte', en: '6 months · 12 startups per cohort' },
    forWho: { fr: 'Projets avec un prototype ou de premiers clients, encore non financés.', en: 'Projects with a prototype or first customers, not yet funded.' },
    summary: {
      fr: 'Un parcours pour tester votre offre sur le terrain, trouver vos premiers clients payants et formaliser votre entreprise.',
      en: 'A track to test your offer in the field, land your first paying customers and register your company.',
    },
    benefits: {
      fr: [
        'Diagnostic de départ et feuille de route sur 6 mois',
        'Un mentor dédié, un rendez-vous toutes les deux semaines',
        'Ateliers chaque mardi : offre, vente, finances, juridique',
        'Poste en coworking à Haie Vive, fibre et salle de réunion',
        "Aide à l'immatriculation (guichet APIEX) et au compte bancaire",
        "Bourse d'amorçage jusqu'à 3 000 000 FCFA (sur sélection)",
      ],
      en: [
        'Kick-off diagnosis and a 6-month roadmap',
        'A dedicated mentor, one meeting every two weeks',
        'Workshops every Tuesday: offer, sales, finance, legal',
        'Coworking desk in Haie Vive, fibre internet and meeting room',
        'Help with company registration and opening a bank account',
        'Seed grant of up to 3,000,000 FCFA (on selection)',
      ],
    },
    price: { fr: 'Gratuit, sans prise de participation', en: 'Free, no equity taken' },
  },
  {
    id: 'acceleration',
    icon: 'rocket',
    name: { fr: 'Accélération « Cap Marché »', en: '“Cap Marché” Acceleration' },
    kicker: { fr: "Des revenus à l'investissement", en: 'From revenue to investment' },
    duration: { fr: '4 mois · 8 entreprises par cohorte', en: '4 months · 8 companies per cohort' },
    forWho: { fr: "Entreprises qui facturent depuis au moins 6 mois et veulent changer d'échelle.", en: 'Companies with at least 6 months of revenue, ready to scale.' },
    summary: {
      fr: "Un programme intensif pour structurer vos chiffres, ouvrir de nouveaux marchés et rencontrer des investisseurs.",
      en: 'An intensive program to get your numbers in order, open new markets and meet investors.',
    },
    benefits: {
      fr: [
        "Préparation à l'investissement : modèle financier, dossier, pitch",
        'Mentors sectoriels (agriculture, finance, santé, énergie)',
        'Mises en relation avec de grands comptes et des distributeurs',
        'Tournée régionale : Parakou, Bohicon, Natitingou',
        'Demo Day devant une quarantaine d’investisseurs et de bailleurs',
        "Prêt d'honneur jusqu'à 10 000 000 FCFA avec notre banque partenaire",
      ],
      en: [
        'Investment readiness: financial model, data room, pitch',
        'Sector mentors (agriculture, finance, health, energy)',
        'Introductions to large buyers and distributors',
        'Regional tour: Parakou, Bohicon, Natitingou',
        'Demo Day in front of around forty investors and funders',
        'Zero-interest loan of up to 10,000,000 FCFA with our partner bank',
      ],
    },
    price: { fr: 'Gratuit, sans prise de participation', en: 'Free, no equity taken' },
  },
  {
    id: 'formations',
    icon: 'book',
    name: { fr: 'Ateliers du samedi', en: 'Saturday workshops' },
    kicker: { fr: 'Formations courtes, à la carte', en: 'Short, à la carte training' },
    duration: { fr: '1 samedi matin · 20 places', en: '1 Saturday morning · 20 seats' },
    forWho: { fr: "Entrepreneurs, porteurs de projet et équipes de PME, accompagnés ou non.", en: 'Founders, project holders and SME teams, whether or not they are in a program.' },
    summary: {
      fr: 'Des ateliers pratiques de 4 heures, animés par des praticiens. Réservation et paiement par Mobile Money.',
      en: 'Practical 4-hour workshops led by practitioners. Book and pay with Mobile Money.',
    },
    benefits: {
      fr: ['Formaliser son entreprise', 'Comptabilité SYSCOHADA simplifiée', 'Vendre sur WhatsApp et Facebook', 'Pitcher devant un investisseur', "Répondre à un appel d'offres", 'Piloter sa trésorerie'],
      en: ['Registering your company', 'Simplified SYSCOHADA bookkeeping', 'Selling on WhatsApp and Facebook', 'Pitching to an investor', 'Answering a tender', 'Managing your cash flow'],
    },
    price: { fr: '25 000 FCFA l’atelier · 80 000 FCFA les 4', en: '25,000 FCFA per workshop · 80,000 FCFA for 4' },
  },
];

/* ───────────── Startups accompagnées ───────────── */
export interface Startup {
  name: string;
  sector: Sector;
  program: 'incubation' | 'acceleration';
  cohort: number;
  city: string;
  pitch: T;
  metric: T;
  color: string;
  featured?: boolean;
}
export const startups: Startup[] = [
  { name: 'SolaKpo', sector: 'energie', program: 'acceleration', cohort: 2025, city: 'Parakou', color: '#f5b82e', featured: true,
    pitch: { fr: 'Kits solaires pour boutiques rurales, payés par petites sommes sur Mobile Money.', en: 'Solar kits for rural shops, paid in small Mobile Money instalments.' },
    metric: { fr: '3 400 kits installés', en: '3,400 kits installed' } },
  { name: 'Maman Lumière', sector: 'sante', program: 'incubation', cohort: 2024, city: 'Cotonou', color: '#c1432a', featured: true,
    pitch: { fr: 'Suivi de grossesse par messages vocaux en fon, yoruba et français.', en: 'Pregnancy follow-up through voice messages in Fon, Yoruba and French.' },
    metric: { fr: '15 000 mamans suivies', en: '15,000 mothers followed' } },
  { name: 'Maïsotech', sector: 'agritech', program: 'acceleration', cohort: 2024, city: 'Bohicon', color: '#7cb342', featured: true,
    pitch: { fr: 'Traçabilité du maïs et du soja pour les coopératives et les acheteurs.', en: 'Maize and soy traceability for cooperatives and buyers.' },
    metric: { fr: '42 coopératives équipées', en: '42 cooperatives equipped' } },
  { name: 'Tontinova', sector: 'fintech', program: 'acceleration', cohort: 2023, city: 'Cotonou', color: '#0e7a70',
    pitch: { fr: 'La tontine numérique : cotisations et tirages suivis sur Mobile Money.', en: 'Digital tontines: contributions and payouts tracked on Mobile Money.' },
    metric: { fr: '9 000 membres actifs', en: '9,000 active members' } },
  { name: 'FroidVert', sector: 'agritech', program: 'incubation', cohort: 2025, city: 'Abomey-Calavi', color: '#3f8f5a',
    pitch: { fr: 'Chambres froides solaires louées à la caisse par les maraîchers.', en: 'Solar cold rooms rented by the crate to market gardeners.' },
    metric: { fr: '−60 % de pertes après récolte', en: '−60% post-harvest losses' } },
  { name: 'Livretto', sector: 'fintech', program: 'incubation', cohort: 2025, city: 'Porto-Novo', color: '#2b6cb0',
    pitch: { fr: "Épargne pour la rentrée scolaire, par petits versements Mobile Money.", en: 'School-fee savings through small Mobile Money deposits.' },
    metric: { fr: '2 100 familles épargnantes', en: '2,100 saving families' } },
  { name: 'DokitaGo', sector: 'sante', program: 'acceleration', cohort: 2025, city: 'Cotonou', color: '#c2185b',
    pitch: { fr: 'Téléconsultation par WhatsApp avec des médecins agréés, 24 h/24.', en: 'Round-the-clock WhatsApp teleconsultation with licensed doctors.' },
    metric: { fr: '28 000 consultations', en: '28,000 consultations' } },
  { name: 'Kalamo', sector: 'education', program: 'incubation', cohort: 2024, city: 'Natitingou', color: '#8e5bd6',
    pitch: { fr: 'Cours audio de soutien scolaire, accessibles par simple appel.', en: 'Audio tutoring lessons reachable with a simple phone call.' },
    metric: { fr: '6 500 élèves inscrits', en: '6,500 pupils enrolled' } },
  { name: 'Stagora', sector: 'education', program: 'acceleration', cohort: 2023, city: 'Cotonou', color: '#d97706',
    pitch: { fr: 'Plateforme de stages entre universités privées et PME.', en: 'Internship platform connecting private universities and SMEs.' },
    metric: { fr: '1 200 stages pourvus', en: '1,200 internships filled' } },
  { name: 'Fumivert', sector: 'energie', program: 'incubation', cohort: 2023, city: 'Ouidah', color: '#5d4037',
    pitch: { fr: 'Charbon écologique fabriqué à partir de coques de coco.', en: 'Clean cooking charcoal made from coconut shells.' },
    metric: { fr: '180 tonnes vendues', en: '180 tonnes sold' } },
  { name: 'Zémexpress', sector: 'commerce', program: 'acceleration', cohort: 2024, city: 'Cotonou', color: '#0277bd',
    pitch: { fr: 'Livraison du dernier kilomètre par des conducteurs de moto formés et assurés.', en: 'Last-mile delivery by trained and insured motorbike riders.' },
    metric: { fr: '350 conducteurs partenaires', en: '350 partner riders' } },
  { name: 'Mon Étal', sector: 'commerce', program: 'incubation', cohort: 2025, city: 'Cotonou', color: '#ad1457',
    pitch: { fr: 'Catalogue WhatsApp et gestion de stock pour les vendeuses du marché.', en: 'WhatsApp catalogue and stock management for market traders.' },
    metric: { fr: '1 800 vendeuses équipées', en: '1,800 traders equipped' } },
];

/* ───────────── Partenaires (fictifs) ───────────── */
export type PartnerCategory = 'funders' | 'finance' | 'academic';
export const partnerCategories: Record<PartnerCategory, { title: T; text: T }> = {
  funders: {
    title: { fr: 'Bailleurs et fondations', en: 'Donors and foundations' },
    text: { fr: 'Ils financent nos programmes gratuits et nos bourses d’amorçage.', en: 'They fund our free programs and seed grants.' },
  },
  finance: {
    title: { fr: 'Partenaires financiers', en: 'Financial partners' },
    text: { fr: "Banques, fonds et réseaux d'investisseurs qui financent nos startups.", en: 'Banks, funds and investor networks that finance our startups.' },
  },
  academic: {
    title: { fr: 'Partenaires académiques et techniques', en: 'Academic and technical partners' },
    text: { fr: 'Écoles, experts et entreprises qui apportent mentors, outils et marchés.', en: 'Schools, experts and companies that bring mentors, tools and markets.' },
  },
};
export const partners: { name: string; short: string; category: PartnerCategory; shape: 'circle' | 'square' | 'leaf' | 'wave' }[] = [
  { name: 'Fondation Horizon Atlantique', short: 'FHA', category: 'funders', shape: 'circle' },
  { name: 'Fonds Ébène pour l’Innovation', short: 'FÉI', category: 'funders', shape: 'leaf' },
  { name: 'Programme Lagunes & Savanes', short: 'PLS', category: 'funders', shape: 'wave' },
  { name: 'Banque des Palmiers', short: 'BdP', category: 'finance', shape: 'square' },
  { name: 'Cocotier Capital', short: 'CC', category: 'finance', shape: 'leaf' },
  { name: 'Réseau Angels du Golfe', short: 'RAG', category: 'finance', shape: 'circle' },
  { name: 'École Supérieure du Littoral', short: 'ESL', category: 'academic', shape: 'square' },
  { name: 'Opérateur télécom partenaire', short: 'OTP', category: 'academic', shape: 'wave' },
  { name: 'Cabinet comptable partenaire', short: 'CCP', category: 'academic', shape: 'circle' },
];

/* ───────────── Événements et actualités ───────────── */
export interface EventItem { date: string; time: T; title: T; place: T; type: T; text: T; price?: T }
export const events: EventItem[] = [
  { date: '2026-12-17', time: { fr: '18 h – 19 h', en: '6pm – 7pm' }, type: { fr: 'En ligne', en: 'Online' },
    title: { fr: 'Session d’information : réussir sa candidature', en: 'Info session: writing a strong application' },
    place: { fr: 'Visioconférence (lien envoyé sur WhatsApp)', en: 'Video call (link sent on WhatsApp)' },
    text: { fr: 'Critères, calendrier et erreurs à éviter, avec l’équipe de sélection. Questions en direct.', en: 'Criteria, timeline and mistakes to avoid, with the selection team. Live Q&A.' },
    price: { fr: 'Gratuit', en: 'Free' } },
  { date: '2027-01-23', time: { fr: '9 h – 13 h', en: '9am – 1pm' }, type: { fr: 'Atelier', en: 'Workshop' },
    title: { fr: 'Atelier : formaliser son entreprise', en: 'Workshop: registering your company' },
    place: { fr: 'Lagune Ventures, Haie Vive, Cotonou', en: 'Lagune Ventures, Haie Vive, Cotonou' },
    text: { fr: 'Statut, immatriculation, fiscalité de départ : repartez avec votre dossier prêt.', en: 'Legal form, registration, first tax steps: leave with your file ready.' },
    price: { fr: '25 000 FCFA · Mobile Money', en: '25,000 FCFA · Mobile Money' } },
  { date: '2027-02-13', time: { fr: '9 h – 17 h', en: '9am – 5pm' }, type: { fr: 'Tournée régionale', en: 'Regional tour' },
    title: { fr: 'Bootcamp candidatures à Parakou', en: 'Application bootcamp in Parakou' },
    place: { fr: 'Parakou (lieu communiqué à l’inscription)', en: 'Parakou (venue shared on registration)' },
    text: { fr: 'Une journée pour préparer votre dossier avec nos chargés de programme et des alumni.', en: 'One day to prepare your application with our program managers and alumni.' },
    price: { fr: 'Gratuit', en: 'Free' } },
  { date: '2027-10-21', time: { fr: '15 h – 20 h', en: '3pm – 8pm' }, type: { fr: 'Demo Day', en: 'Demo Day' },
    title: { fr: 'Demo Day 2027', en: 'Demo Day 2027' },
    place: { fr: 'Cotonou', en: 'Cotonou' },
    text: { fr: 'Les startups de la cohorte 2027 présentent leurs résultats aux investisseurs et aux bailleurs.', en: 'The 2027 cohort presents its results to investors and funders.' },
    price: { fr: 'Sur invitation', en: 'By invitation' } },
];

export interface NewsItem { date: string; tag: T; title: T; text: T }
export const news: NewsItem[] = [
  { date: '2026-12-01', tag: { fr: 'Appel à candidatures', en: 'Call for applications' },
    title: { fr: 'Cohorte 2027 : les candidatures sont ouvertes', en: '2027 cohort: applications are open' },
    text: { fr: '20 places en incubation et en accélération, dont la moitié réservée aux projets hors de Cotonou.', en: '20 seats across incubation and acceleration, half of them reserved for projects outside Cotonou.' } },
  { date: '2026-11-20', tag: { fr: 'Demo Day', en: 'Demo Day' },
    title: { fr: 'Demo Day 2026 : 210 millions FCFA d’intentions d’investissement', en: 'Demo Day 2026: 210 million FCFA in investment pledges' },
    text: { fr: 'Neuf startups ont présenté leurs résultats devant 38 investisseurs. Retour sur une soirée record.', en: 'Nine startups pitched to 38 investors. A look back at a record evening.' } },
  { date: '2026-10-14', tag: { fr: 'Partenariat', en: 'Partnership' },
    title: { fr: 'Un nouveau fonds pour les startups agricoles du Nord', en: 'A new fund for agricultural startups in the North' },
    text: { fr: 'Avec la Fondation Horizon Atlantique, 12 bourses d’amorçage dédiées au Borgou et à l’Atacora.', en: 'With the Horizon Atlantique Foundation, 12 seed grants dedicated to Borgou and Atacora.' } },
  { date: '2026-09-05', tag: { fr: 'Alumni', en: 'Alumni' },
    title: { fr: 'Maman Lumière passe le cap des 15 000 mamans suivies', en: 'Maman Lumière now follows 15,000 mothers' },
    text: { fr: 'Incubée en 2024, la startup étend son service vocal aux maternités de Porto-Novo.', en: 'Incubated in 2024, the startup is bringing its voice service to maternity wards in Porto-Novo.' } },
];

/* ───────────── Témoignages (fictifs) ───────────── */
export const testimonials: { quote: T; author: T }[] = [
  {
    quote: {
      fr: "Avant Cap Marché, on vendait nos kits au bouche-à-oreille. En quatre mois, on a mis nos chiffres au clair et signé notre premier distributeur à Parakou.",
      en: 'Before Cap Marché, we sold our kits by word of mouth. In four months we got our numbers straight and signed our first distributor in Parakou.',
    },
    author: { fr: 'Cofondateur de SolaKpo, cohorte Accélération 2025', en: 'Co-founder of SolaKpo, 2025 Acceleration cohort' },
  },
];

/* ───────────── Utilitaires ───────────── */
export function formatDate(iso: string, lang: Locale, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { timeZone: 'Africa/Porto-Novo', ...opts }).format(new Date(iso.length === 10 ? `${iso}T12:00:00+01:00` : iso));
}
