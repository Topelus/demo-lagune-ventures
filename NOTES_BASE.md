# Améliorations suggérées pour `04_demos/_base`
1. **Footer** : `.site-footer a { color: inherit }` écrase la couleur de `.btn--whatsapp` (texte blanc sur vert, contraste 2:1, échec Lighthouse). Utiliser `.site-footer a:not(.btn)`.
2. **global.css** : la couleur du focus des champs est en dur (`rgb(217 130 43 / .35)`). Passer par une variable `--color-focus-ring` dans `theme.css`.
3. **Script de formulaire** : extrait de `ContactForm.astro` vers `src/scripts/forms.ts` pour être partagé par d'autres formulaires (candidature, inscription).
4. **`build.inlineStylesheets: 'always'`** dans `astro.config.ts` : supprime les CSS bloquants (gain estimé 200 à 700 ms en mobile simulé).
5. **Typographie FR** : prévoir des espaces insécables avant `? ! :` et dans les guillemets « ».
6. `aria-current` : comparer avec `startsWith` pour marquer aussi les sous-pages.

## 7. `scripts/og-image.mjs` : écrire via un tampon
`sharp(...).toFile('public/og-default.png')` sort en code 1 sous Windows quand le fichier existe déjà (« unable to open for write »). Remplacer par `writeFile(chemin, await sharp(...).png().toBuffer())`, comme dans `demo-sae/scripts/og-image.mjs`.

## 8. Titre de héros calé sur sa colonne
Pour un titre en capitales très grand, `font-size: clamp(2.5rem, 13cqi, 6.5rem)` avec `container-type: inline-size` sur la colonne de texte évite qu'un mot long (« L'INVESTISSEMENT ») déborde entre 1024 et 1440 px. Utile pour un bloc héros réutilisable.

## 9. Outil de retouche des photos Pexels
`demo-sae/scripts/prepare-photos.mjs` floute une zone (logo d'ordinateur) et recadre une image avec sharp, en mémoire. La règle « pas de marques visibles » revient sur chaque site : un script générique dans la base (`npm run photos`) ferait gagner du temps.

## 10. Menu plein écran sans dépendance (refonte « L'affiche »)
`src/components/Header.astro` : le bouton « Menu » est un lien vers `#menu`, ouvert par `:target` sans JS. Avec JS (~600 octets) : pas de saut de page, Échap pour fermer, et le reste de la page passe en `inert` (piège du focus gratuit). Réutilisable tel quel comme bloc « menu plein écran ».

## 11. Titres calés sur la largeur, par langue
Le titre du héros utilise des unités `cqi` mesurées pour chaque langue (`titleFit` dans `src/views/Home.astro`) : « FROM IDEA » est plus large que « DE L'IDÉE ». Un bloc héros typographique réutilisable devrait prévoir ce réglage par langue.

## 12. Duotone préparé au build
`scripts/duotone.mjs` produit des JPEG duotone (deux couleurs du thème) avec sharp, sans filtre CSS ni `mix-blend-mode` au rendu : plus léger et identique sur tous les navigateurs.

## 13. Captures fiables
Chrome headless seul impose une largeur minimale (~500 px) : la capture mobile à 390 px est coupée. Utiliser puppeteer-core (déjà présent avec Lighthouse) avec `setViewport({ width: 390, isMobile: true })`, et passer les images `loading="lazy"` en `eager` avant une capture pleine page.
