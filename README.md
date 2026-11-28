# PETER PHARMA

Gestion intelligente de votre pharmacie, par QEVRION SECURE.
Application web installable (PWA), fonctionne hors ligne avec une base locale (IndexedDB).

## Fichiers
- `index.html` : toute l'application
- `sw.js` : service worker (hors ligne)
- `manifest.webmanifest` : paramètres d'installation
- `icons/` : logo (192, 512, maskable)

## Mettre en ligne (GitHub Pages)
1. Créer un dépôt GitHub (ex. `peter-pharma`) et y envoyer tous ces fichiers à la racine.
2. Settings > Pages > Source : `Deploy from a branch` > branche `main`, dossier `/ (root)` > Save.
3. Après 1 à 2 minutes : `https://VOTRE-NOM.github.io/peter-pharma/`
4. Ouvrir l'adresse dans Chrome Android > menu > « Installer l'application ».

## Créer l'APK (PWABuilder)
1. Aller sur https://www.pwabuilder.com et coller l'adresse GitHub Pages.
2. Vérifier le score, puis « Package for stores » > Android.
3. Télécharger le paquet : installer l'APK de test, ou le AAB pour le Play Store.

## Mettre à jour
Modifier `index.html`, puis changer la version dans `sw.js` (`peter-pharma-v2`, etc.)
pour que les téléphones reçoivent la nouvelle version.

## Première utilisation
Créer la pharmacie et l'administrateur (PIN), ajouter un produit
(ex. comprimé 100 FC, plaquette = 10 comprimés, boîte = 10 plaquettes), faire une entrée de stock avec lot
et date d'expiration, puis vendre.

## Pas encore inclus
Synchronisation serveur, multi-site, clients/crédit, ordonnances, inventaire par scan,
impression Bluetooth directe, chiffrement de la base, import Excel, tests automatisés.
