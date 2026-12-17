# PROTEIN STORE MAROC (`proteinstore.ma`)

Site e-commerce **SEO-First** de nutrition sportive et compléments alimentaires au Maroc (basé à Marrakech, livraison express 24h-48h partout au Maroc avec paiement à la livraison — COD).

## Architecture & Fonctionnalités

- **SEO Technique & Programmatic SEO (SSG)** :
  - Chaque route (`/`, `/boutique`, `/categorie/:slug`, `/produit/:slug`, `/livraison/:citySlug`, `/faq`, `/contact`) est pré-rendue en HTML statique dans `dist/` via `scripts/prerender.mjs` (History API propre, zéro `#` hash routing).
  - Balises `title`, `meta description`, `canonical`, OpenGraph (`og:image`, `product:price:*`), Twitter Cards, `max-image-preview:large` (Google Discover / Pinterest / TikTok) et données structurées JSON-LD (`SportingGoodsStore`, `WebSite`, `Product` + `Offer`, `FAQPage`, `BreadcrumbList`).
  - Génération automatique de `sitemap.xml` (avec `<image:image>`), `robots.txt` et `404.html`.
- **E-commerce Maroc (COD & WhatsApp)** :
  - Panier persistant avec barre de livraison gratuite dès `600 DH` (sinon `30 DH`).
  - Modal **Commande Rapide COD** (Nom, Téléphone marocain, Ville, Adresse) + confirmation WhatsApp en 1 clic.
  - Widget et section **Support WhatsApp (`+212 6 04 47 38 51`)** avec raccourcis rapides.
  - Switch `FR / AR` (support RTL arabe intégré).

## Démarrage Rapide

```bash
npm install
npm run dev      # Serveur de développement local
npm run build    # Vérification TypeScript + Build Client + Pré-rendu SSG (dist/)
npm run preview  # Prévisualisation du build de production sur localhost:4173
```

## Où Modifier le Contenu ?

- **Numéro WhatsApp, ville principale, seuils de livraison, domaine** : `src/config/site.ts`
- **Produits, prix, variantes, stock et valeurs nutritionnelles** : `src/data/products.ts`
- **Catégories & objectifs** : `src/data/categories.ts`
- **Pages locales villes du Maroc (Programmatic SEO)** : `src/data/cities.ts`
- **Questions fréquentes (FAQ)** : `src/data/faq.ts`

> Après tout ajout de produit ou de ville, relancez `npm run build` : les nouvelles pages HTML, le `sitemap.xml` et les schémas JSON-LD sont générés automatiquement.

## Déploiement GitHub Pages + Cloudflare

1. Créez un dépôt GitHub et poussez ce dossier sur la branche `main`.
2. Dans **Settings → Pages → Source**, sélectionnez **GitHub Actions** (le workflow `.github/workflows/deploy-pages.yml` est déjà configuré).
3. Si vous utilisez votre nom de domaine personnalisé (`proteinstore.ma`) avec **Cloudflare** :
   - Activez **SSL/TLS → Full (strict)** et **Always Use HTTPS** sur Cloudflare.
   - Ajoutez un fichier `public/CNAME` contenant `proteinstore.ma` (si hébergé sur GitHub Pages avec domaine personnalisé).
   - Si vous testez d'abord sur `https://votre-user.github.io/nom-du-repo/` sans domaine personnalisé, construisez avec `VITE_BASE_PATH=/nom-du-repo/`.
