# Démo SAE : Lagune Ventures (incubateur fictif, Cotonou)

> Démo Kanvo Studio. Structure, startups, chiffres et partenaires **fictifs**. `concept.enabled = false` ; mention « Site de démonstration réalisé par Kanvo Studio » en pied de page.

## Concept
- **Nom :** Lagune Ventures. Aucune structure béninoise de ce nom trouvée (recherches web du 2026-12-09).
- **Direction et palette** (validées le 2026-12-09, `design/DESIGN.md`, moodboard dans `design/moodboard.md`) : l'énergie des enseignes peintes à la main de Cotonou, la rigueur d'un rapport d'impact pour les bailleurs. Vermillon `#C8321A`, bleu enseigne `#1E4FA0`, jaune `#F2C230`, encre `#17140F`, chaux `#F3F1EC`. Barlow Condensed + Barlow, auto-hébergées.
- **Structure « L'affiche »** (refonte du 2026-12-09, maquette de l'accueil validée par l'utilisateur) :
  - **Menu :** barre fine (logo, WhatsApp, Candidater, Menu) et menu plein écran à rubriques géantes numérotées, sur toutes les tailles. Fonctionne sans JS (`:target`).
  - **Héros :** typographie seule, deux lignes calées sur la largeur (tailles par langue dans `titleFit`, `src/views/Home.astro`), compte à rebours en chiffres géants, puis bandeau défilant des startups (arrêté si `prefers-reduced-motion`).
  - **Grille :** pleine largeur, bento pour les chiffres et les programmes.
  - **Images :** duotone bleu / vermillon préparé au build (`scripts/duotone.mjs`), recadré serré ; bandeau bord à bord (Actualités), photo découpée en flèche (bloc final de l'accueil). Aucune photo dans les héros.
  - **Formes et boutons :** angles vifs, traits de 3 à 6 px, gros blocs-liens pleine largeur ; actions secondaires en liens soulignés avec flèche. Plus de paire bouton plein + contour.
  - **WhatsApp :** intégré à la barre et au menu, plus de pastille flottante.
  - **Signature :** cadre à double filet, réservé aux cases mises en avant et aux formulaires.
- **Photos :** 3 photos Pexels (crédits et retouches dans `CREDITS.md`), aucune utilisée comme portrait ; le témoignage porte des initiales.
- **Écarts avec les autres sites :** ligne « Démo SAE » du registre `00_pilotage/registre_styles.md`, remplie axe par axe.

## Pages (FR + EN)
| FR | EN | Contenu |
|---|---|---|
| `/` | `/en/` | Affiche typographique + compte à rebours, bandeau défilant, bento (chiffres, photo, 3 programmes), méthode, startups à la une, témoignage, partenaires, agenda, bloc « Candidater » |
| `/programmes/` | `/en/programs/` | Incubation « Germe », Accélération « Cap Marché », Ateliers du samedi (réservation WhatsApp, paiement Mobile Money), offre institutions |
| `/candidater/` | `/en/apply/` | Compte à rebours (date dans `site.config.ts` → `call.deadline`), critères, calendrier, formulaire de candidature (Web3Forms, mode démo), FAQ |
| `/startups/` | `/en/startups/` | 12 startups, filtres par secteur en JS natif (lien partageable `?secteur=`) |
| `/partenaires/` | `/en/partners/` | Bailleurs / financiers / académiques fictifs, impact, « Devenir partenaire » |
| `/actualites/` | `/en/news/` | Événements (inscription WhatsApp), actualités, abonnement WhatsApp |
| `/contact/` | `/en/contact/` | Formulaire, WhatsApp, plan, horaires |

Contenu éditable : `src/data/content.ts`. Serveur : `npx astro preview --port 4331` après `npm run build`.

## Lighthouse mobile (2026-12-09, Lighthouse 12, Chrome, build local, structure « L'affiche »)
| Page | Perf. | Access. | Bonnes pr. | SEO | LCP | CLS | Poids |
|---|---|---|---|---|---|---|---|
| Accueil | 98 | 100 | 100 | 100 | 1,5 s | 0,007 | 140 Ko (1 photo visible au chargement) |
| Accueil EN | 99 | 100 | 100 | 100 | 1,5 s | 0 | 140 Ko |
| Programmes | 100 | 100 | 100 | 100 | 1,4 s | 0,033 | 101 Ko |
| Candidater | 100 | 100 | 100 | 100 | 1,4 s | 0,001 | 105 Ko |
| Startups | 99 | 100 | 100 | 100 | 1,4 s | 0,061 | 101 Ko |
| Partenaires | 100 | 100 | 100 | 100 | 1,4 s | 0 | 100 Ko |
| Actualités | 100 | 100 | 100 | 100 | 1,4 s | 0 | 123 Ko (1 photo) |
| Contact | 100 | 100 | 100 | 100 | 1,4 s | 0 | 101 Ko |

Programmes est mesurée après correction d'un contraste (numéros du sommaire). Les autres pages anglaises partagent les mêmes gabarits. Aucune page ne déborde horizontalement à 390, 1024, 1440 et 1920 px.

## Arguments de vente illustrés
- **Appel à candidatures en ligne** avec compte à rebours et formulaire structuré : fini les dossiers par e-mail ou papier.
- **Bilingue FR/EN** pour les bailleurs anglophones ; page Partenaires et indicateurs d'impact qui rassurent les financeurs.
- **Portfolio filtrable** : vitrine des startups pour investisseurs et acheteurs.
- **WhatsApp partout** avec messages préremplis (inscription atelier, événement, aide à la candidature).
- **Mobile Money** pour les formations payantes (FedaPay / Kkiapay, compte marchand au nom de la structure).
- **Léger** : photos WebP en tailles adaptées à l'écran, polices auto-hébergées, aucun script externe : lisible en 3G.
- **Appel à candidatures toujours visible** : bouton « Candidater » dans la barre, bloc « Candidater avant le 15 mars » dans le menu, compte à rebours en tête de l'accueil et de la page Candidater.

## Captures
Structure « L'affiche » (puppeteer, Chrome) : `captures/accueil-ordinateur.png` (1440 × 900), `captures/accueil-mobile.png` (390 × 844), versions `-complet` (page entière), `captures/menu-ordinateur.png` et `captures/menu-mobile.png` (menu ouvert). Version précédente : `captures/v1-*.png`. Chrome headless seul impose une largeur minimale d'environ 500 px : utiliser puppeteer pour le mobile.
