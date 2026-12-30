# BEIEC — Site vitrine national (prêt pour Vercel)

Site multi-pages pour **BEIEC (Bureau d'Études Ingénierie Environnement et Consultation)** — Cabinet agréé par l'État intervenant partout au Maroc.

## Pages & Architecture

- `index.html` (`/`) — Accueil : hero carrousel auto-défilant (chantiers & ingénieurs sur site), barre d'action rapide (appel direct, WhatsApp, page devis, rappel rapide), présentation du cabinet, 3 pôles d'expertise, galerie chantiers avec lightbox, méthode en 4 étapes, contact & carte.
- `devis.html` (`/devis`) — Page dédiée à la demande de devis : checklist interactive des 4 éléments à préparer, formulaire complet (pré-sélection possible via `?type=civil|env|eco`), aperçu WhatsApp en direct, copie du récapitulatif et appel direct.
- `styles.css` — Palette contrastée (bleu nuit `#05111d`, bleu royal `#0284c7`, vert émeraude `#16a34a`, or prestige `#f59e0b`, blanc pur) et typographies **`Sora`** + **`Manrope`**.
- `app.js` — Carrousel auto-défilant, barre de rappel rapide, lightbox chantier, checklist interactive et générateur de demande de devis.
- `vercel.json` — Configuration Vercel (`cleanUrls: true` pour `/devis`, cache `immutable` sur `/assets/*`, en-têtes de sécurité HTTP).
- `beiec-logo-white.jpg` — Logo BEIEC converti sur fond blanc pur (`#FFFFFF`).

## Déploiement sur Vercel

1. Poussez ce dossier vers votre dépôt GitHub nommé **`beiec`**.
2. Importez le dépôt sur [vercel.com/new](https://vercel.com/new) (*Framework Preset*: **Other**, aucune commande de build requise).
3. Cliquez sur **Deploy** — `/` et `/devis` fonctionneront automatiquement avec `vercel.json`.
