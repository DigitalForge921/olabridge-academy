# OLABRIDGE ACADEMY — publication statique

Cette version contient uniquement les pages HTML publiques, leurs feuilles de style, scripts, images, robots.txt, sitemap.xml et .htaccess. Elle n’inclut ni PHP, ni base de données, ni fichier de configuration privé.

## Déployer chez 001.africa (cPanel)

1. Connectez-vous à l’espace client 001.africa et ouvrez le cPanel de l’hébergement.
2. Dans le Gestionnaire de fichiers, ouvrez le dossier web du domaine (souvent `public_html`).
3. Téléversez les fichiers et dossiers de ce répertoire dans le dossier web. `index.html` doit être directement dans le document root.
4. Remplacez dans les pages et `sitemap.xml` l’ancien domaine `https://olabridgeacademy.bj` par le domaine final.
5. Activez AutoSSL/HTTPS depuis cPanel et vérifiez la page d’accueil, les liens, le menu mobile, les images et le parcours WhatsApp.

Les pages utilisent des extensions `.html`; le formulaire prépare un message WhatsApp dans le navigateur et n’enregistre aucune inscription. Le numéro configuré dans `assets/js/static-registration.js` est celui déjà présent dans la configuration du projet. Vérifiez qu’il s’agit toujours du contact officiel avant publication.

## Avant publication

Les pages légales demandent encore des informations officielles, notamment l’identité/adresse de l’éditeur et la durée de conservation des messages. Les conditions d’annulation et de remboursement doivent être précisées par OLABRIDGE. Complétez-les et faites valider ces informations avant de rendre le site public.
