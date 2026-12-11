# DESIGN.md : Lagune Ventures (démo SAE)

Statut : direction, palette et polices **validées le 2026-12-09** ; **refonte structurelle « L'affiche »** demandée le même jour (section « Structure » ci-dessous) : maquette de l'accueil validée par l'utilisateur, puis toutes les pages refaites (2026-12-09).
Point de départ : `ui-ux-pro-max --design-system` (« Minimalism & Swiss Style », noir éditorial + rose, Outfit / Rubik). On garde la rigueur de grille et l'esprit éditorial ; on écarte le rose et **Outfit** (police de Kanvo). La recherche `--stack astro` n'a renvoyé aucune règle spécifique. Moodboard : `design/moodboard.md`.

## Direction (5 lignes)

- **Produit :** le site d'un incubateur-accélérateur de Cotonou qui recrute des startups de tout le Bénin, les montre aux investisseurs et rend des comptes à ses bailleurs, souvent anglophones.
- **Caractère :** franc, énergique, redevable.
- **Monde :** les **enseignes peintes à la main** des ateliers et boutiques de Cotonou (aplats rouge et bleu, lettres condensées, cadre peint, flèches) croisées avec le **rapport d'impact** d'un bailleur (chiffres en grille, filets fins).
- **Moments :** (1) le héros-affiche : aplat vermillon bord à bord, titre condensé qui occupe toute la largeur de l'écran, compte à rebours composé dans l'affiche, puis un bandeau qui fait défiler les noms des startups ; (2) la **grille bento** où chiffres d'impact et programmes se partagent des cases de tailles différentes, comme un mur d'affiches.
- **Signature :** **le cadre à double filet** des enseignes peintes (un trait épais, un espace, un trait fin), réservé aux cases bento mises en avant et aux formulaires. Un seul détail, partout le même.

## Palette

| Rôle | Nom | Code | Usage |
|---|---|---|---|
| Fond | Blanc de chaux | `#F3F1EC` | Fond général |
| Fond alterné | Chaux grise | `#E8E3D8` | Sections alternées |
| Surface | Blanc | `#FFFFFF` | Cartes, formulaires |
| Texte / encre | Encre | `#17140F` | Texte, titres, pied de page, boutons secondaires |
| Texte secondaire | Gris mur | `#5A554C` | Légendes |
| Primaire | **Vermillon enseigne** | `#C8321A` | Aplat du héros, bouton principal (texte blanc), filets |
| Vermillon foncé | | `#A82A14` | Survol du bouton |
| Secondaire | **Bleu enseigne** | `#1E4FA0` | Aplat du tableau d'impact, liens |
| Rehaut | Jaune pinceau | `#F2C230` | Chiffres sur le bleu, un seul usage par écran |
| WhatsApp | | `#25D366` | Bouton WhatsApp uniquement |

Contrastes vérifiés (WCAG 2.1) :

| Paire | Ratio | Niveau |
|---|---|---|
| Encre sur chaux | 16,3 : 1 | AAA |
| Gris mur sur chaux | 6,6 : 1 | AA |
| Gris mur sur chaux grise | 5,8 : 1 | AA |
| Blanc sur vermillon (bouton, héros) | 5,4 : 1 | AA |
| Vermillon sur chaux (mots en rouge, liens forts) | 4,7 : 1 | AA |
| Blanc sur bleu enseigne | 7,8 : 1 | AAA |
| Bleu enseigne sur chaux (liens) | 6,9 : 1 | AA |
| Jaune pinceau sur bleu (grands chiffres) | 4,7 : 1 | AA |
| Encre sur jaune pinceau | 11,0 : 1 | AAA |

Pas de dégradé, pas d'ombre colorée, pas de halo. Profondeur par les aplats et les filets.

## Polices

- **Titres : Barlow Condensed** 600 et 700, l’écho des lettres condensées des enseignes. Le 700 est assumé (archétype « L’affiche ») : c’est la graisse des affiches. Capitales seulement pour les titres d’affiche (héros, en-têtes de page, rubriques du menu, bloc « Candidater », nom du pied de page) ; casse de phrase ailleurs.
- **Texte : Barlow** 400 et 600, de la même famille, très lisible sur téléphone.
- Les deux via `@fontsource` (sous-ensemble latin), environ 80 Ko, `font-display: swap`. Chiffres en `tabular-nums`.

## Structure « L'affiche » (8 axes, refonte du 2026-12-09)

La version 1 partageait le squelette des autres démos (barre classique, héros texte + photo avec un élément qui chevauche, conteneur de 1140 px, bouton plein + contour, pastille WhatsApp flottante). L'affiche rompt sur les 8 axes.

| Axe | Version 1 (abandonnée) | **L'affiche** |
|---|---|---|
| **Menu** | Barre classique : logo, 5 liens, EN, bouton | **Barre fine** (logo, WhatsApp, « Candidater », bouton « Menu ») et **menu plein écran** sur toutes les tailles d'écran : rubriques en très grand, numérotées 01 à 05, langue et coordonnées en bas |
| **Héros** | Texte à gauche, photo encadrée à droite, compte à rebours qui chevauche | **Typographie seule**, bord à bord : titre condensé calé sur la largeur de l'écran, phrase et bloc « Candidater » dessous, compte à rebours en **ligne de chiffres géants** dans la composition, puis **bandeau défilant** des startups (immobile si `prefers-reduced-motion`) |
| **Grille** | Conteneur centré de 1140 px, rangées de cartes identiques | **Pleine largeur** avec marges latérales, **bento** de cases de tailles variées (chiffres et programmes), colonnes de lecture limitées en `ch` |
| **Clair / sombre** | Clair | **Alternance** d'aplats : vermillon, chaux, encre, bleu |
| **Images** | Photos en couleur posées dans un cadre | **Duotone** bleu enseigne / vermillon, recadrées serré, parfois **découpées** (flèche d'enseigne) ; jamais de photo « posée à droite » ; aucune photo dans le héros |
| **Formes** | Angles presque droits, filets fins | **Angles vifs, traits épais** (3 à 6 px encre), aplats sans ombre |
| **Boutons** | Plein + contour côte à côte | **Gros blocs** pleine largeur sur mobile, un seul par zone ; les actions secondaires sont des **liens soulignés avec flèche** |
| **WhatsApp** | Pastille flottante | **Intégré à la barre du haut** (icône + mot) et au menu plein écran ; plus de pastille |

### Accueil, de haut en bas
1. **Barre fine** (3,5 rem) sur chaux, trait encre de 3 px dessous.
2. **Héros-affiche** vermillon : surtitre, titre « DE L'IDÉE / À L'INVESTISSEMENT. » sur deux lignes, chacune calée sur la largeur ; dessous, en deux colonnes sur ordinateur : la phrase d'accroche, puis le bloc blanc « Candidater avant le 15 mars » ; une ligne de chiffres « Clôture dans 96 j 15 h 11 min » séparée par un trait blanc épais.
3. **Bandeau défilant** encre : noms des 12 startups en jaune, séparés par des carrés.
4. **Bento « Lagune Ventures en un coup d'œil »** : 84 startups (bleu, grande case), 1,3 Md FCFA (jaune), 620 emplois (encre), 41 % (vermillon), photo duotone de l'atelier, puis les 3 programmes (cases chaux à trait épais, la case Accélération mise en avant avec le double filet). Chaque case de programme est un lien entier.
5. **Méthode** sur encre : 4 étapes numérotées en très grand, en ligne sur ordinateur.
6. **Startups à la une** : 3 vignettes pleine largeur séparées par des traits, puis la citation en très grand (initiales, jamais de photo).
7. **Partenaires** : bande de logos fictifs entre deux traits.
8. **Agenda** : 3 dates géantes.
9. **Grand bloc « Candidater »** pleine largeur (toute la case est le lien), avec la photo duotone des fondatrices découpée en flèche.
10. **Pied de page** encre : nom de la structure en très grand sur toute la largeur, colonnes de liens et de contacts.

### Mobile
Barre fine (logo, icône WhatsApp, bouton « Menu ») ; « Candidater » passe dans le héros et dans le menu. Le titre reste calé sur la largeur. Le bento passe sur 2 colonnes. Tous les blocs d'action sont pleine largeur.

## Style des sections

- **Chiffres d'impact et programmes :** dans le bento (voir « Structure »).
- **Méthode :** 4 étapes numérotées en très grand sur aplat encre, pas de grille d'icônes.
- **Startups :** mosaïque de vignettes ; chaque startup a un monogramme sur un aplat de sa couleur, nom en Barlow Condensed. Filtres en pastilles encre / blanc.
- **Témoignage :** citation en grand sur chaux, **initiales** dans un carré vermillon (aucune photo de personne : licence Pexels).
- **Partenaires :** logos fictifs en trait encre, dans une grille à filets fins.
- **Calendrier de candidature :** ligne verticale avec dates en Barlow Condensed, comme la référence ao Ventures.
- **Icônes :** Lucide, trait 1,75, couleur encre. Pas d'émoji.
- **Photos Pexels** (3 au maximum, toutes en duotone bleu / vermillon préparé par `scripts/prepare-photos.mjs`, WebP < 150 Ko, crédits dans `CREDITS.md`) :
  - fondatrices (grand bloc « Candidater », découpé en flèche, duotone) : https://www.pexels.com/photo/two-women-collaborating-with-laptops-in-lagos-30690398/ (Ninthgrid) ;
  - atelier : https://www.pexels.com/photo/a-man-and-a-woman-standing-beside-white-board-4990549/ (Antoni Shkraba) ;
  - événements / Demo Day : https://www.pexels.com/photo/business-people-engaging-at-trade-show-in-accra-39680007/ (Wo Nfoni Media), recadrée sans marque visible.

## Écarts avec le registre des styles et les autres démos

| Axe | Kanvo Studio | Démo École (Les Rôniers) | **Démo SAE (Lagune Ventures)** |
|---|---|---|---|
| Style | Sobre, artisanal, fond crème | Cahier d'écolier éditorial | **Enseigne peinte × rapport d'impact, aplats francs** |
| Palette | Indigo + ocre + crème | Vert tableau + jaune soleil + rouge marge | **Vermillon + bleu enseigne + encre sur blanc de chaux** |
| Polices | Outfit / Inter | Literata / Atkinson Hyperlegible | **Barlow Condensed / Barlow** |
| Héros | (à venir) | Cahier ouvert, photo + cachet | **Affiche typographique bord à bord + bandeau défilant** |
| Signature | Pagne kanvô | Marge rouge | **Cadre à double filet** |

Différent sur les 5 axes de Kanvo et de la démo École. La démo Immobilier n'a pas encore de `DESIGN.md`.

## Ce qui change par rapport à la version déjà construite

La version actuelle (palette « Lagune et soleil » vert + jaune, Sora / DM Sans, illustration SVG de pirogue) était trop proche de la démo École (vert + jaune). On garde **tout le contenu, les pages, le compte à rebours, les filtres, les formulaires et les données**. On change : thème, polices, héros, chiffres d'impact, programmes, méthode, cadre à double filet, photos Pexels à la place de l'illustration, puis passe `unslop` page par page.
