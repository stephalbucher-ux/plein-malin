# Plein Malin

Appli web gratuite qui affiche les stations-service les moins chères autour de vous (gazole, SP95-E10, SP95, SP98, E85, GPLc). Elle marche sur iPhone, Android, Mac et PC, directement dans le navigateur.

- **Position** : bouton « Me localiser » (GPS du téléphone) ou recherche d'une ville / d'un code postal.
- **Prix** : API ouverte du gouvernement, jeu « Prix des carburants en France – Flux instantané – v2 » (DGCCRF, mis à jour toutes les 10 min environ) sur data.economie.gouv.fr. Aucune clé, aucun abonnement.
- **Recherche de lieu** : API de géocodage de l'IGN (data.geopf.fr).
- **Carte** : MapLibre + style « Liberty » d’OpenFreeMap (gratuit, sans clé, données OpenStreetMap). Bouton « Plein écran » (le bouton retour du téléphone la referme), fiche de la station dans la carte, « Chercher ici » après un déplacement, bouton pour recentrer. Les petites stations sont dessinées par la carte elle-même (plus fluide qu'avec des éléments HTML).
- **Enseignes** : les prix officiels ne donnent pas le nom de l'enseigne. L'appli interroge l'API Overpass d'OpenStreetMap (`amenity=fuel`) sur la zone affichée et associe chaque station officielle à la station OpenStreetMap la plus proche (300 m maximum, une seule fois chacune). Résultat gardé 30 jours dans le téléphone. Si OpenStreetMap ne répond pas, l'appli affiche simplement l'adresse.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Toute l'appli (HTML, CSS, JavaScript) |
| `manifest.webmanifest` | Permet « Ajouter à l'écran d'accueil » |
| `icons/` | Icônes de l'appli (iPhone 180 px, Android 192 / 512 px) |
| `sw.js` | Service worker minimal (installation + message hors connexion, aucun cache) |
| `vercel.json` | En-têtes de cache pour Vercel |

## Installer sur iPhone

Ouvrir le lien dans Safari → bouton Partager → « Sur l'écran d'accueil ». L'appli s'ouvre ensuite en plein écran comme une vraie appli.

## Déploiement

Site statique, aucune compilation : Vercel publie le dépôt tel quel à chaque `git push` sur `main`.
