# Digitixx — site boutique

Boutique d'impressions numériques (art mural). Site statique multi-langues, déployé sur Vercel.

## Liens

- Site en ligne : https://digitix-blue.vercel.app/
- Dépôt : https://github.com/yannick21-rgb/digitix

## Contenu

- Accueil avec sélecteur de langue (EN, FR, ES, PT, IT), sans rechargement.
- 6 collections : Moon & Mountain, Violet Nebula, Wet Forest, Wild Life (5 impressions), The Wedding Dress, Flowers (4 impressions).
- Le Calm Wall (12 impressions, trois collections) : $24.99 — lien Chariow à renseigner dans `links.js`.
- Une page statique par collection et par langue (`/<lang>/collections/<slug>/`) : galerie, prix, formats, licence, collections associées, partage (WhatsApp, Facebook, X, Telegram, Pinterest, LinkedIn).
- `sitemap.xml` et `robots.txt` générés avec les pages de collection.

## Structure

```
publish/
  index.html, app.js, style.css   # page d'accueil
  i18n.js                         # source unique du contenu
  en/ fr/ es/ pt/ it/             # pages collections par langue
  images/, mockups/, pins/        # visuels
  api/                            # fonctions serverless (newsletter)
  build/ (hors dépôt)             # scripts de génération
```

## Déploiement

Le dépôt est connecté à Vercel : un push sur `main` déploie automatiquement.

```bash
git push origin main
```

Pour modifier le contenu, éditer `i18n.js`, puis régénérer les pages de collection
(le script `build_collection_pages.js` est dans le dépôt parent `orane-shop/build/`).

## Historique

Voir `git log`. Le site est également documenté dans `../README.md` (orane-shop).