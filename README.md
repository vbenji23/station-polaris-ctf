VOICI L4ACCES WEB https://vbenji23.github.io/station-polaris-ctf/

# Station Polaris — CTF web

Site d'entraînement au CTF entièrement statique : l'intranet volontairement vulnérable d'une base de recherche arctique fictive.
Treize flags au format `POLARIS{...}`, 2200 points au total. Aucun serveur n'est nécessaire, le site tourne sur GitHub Pages.

## Jouer

- En ligne : activez GitHub Pages (Settings → Pages → branche `main`, dossier `/root`), puis ouvrez `https://<utilisateur>.github.io/<depot>/`.
- En local : `python3 -m http.server 8000` dans le dossier, puis http://localhost:8000.
  (Ouvrir les fichiers directement en `file://` empêche le chargement des fiches du personnel.)

Le tableau CTF (`ctf.html`) valide les flags et garde votre progression dans le navigateur.

## Défis

| Défi | Catégorie | Difficulté | Points |
|---|---|---|---|
| Bavardages | Web | Facile | 50 |
| Les robots sont bavards | Web | Facile | 50 |
| Fréquence de secours | Crypto | Facile | 100 |
| Promotion express | Web | Facile | 100 |
| Fiche zéro | Web | Moyen | 150 |
| Mot de passe prévisible | OSINT | Moyen | 150 |
| Station fantôme | Web | Moyen | 200 |
| Badge de direction | Web | Moyen | 200 |
| Le message du convoi | Crypto | Moyen | 200 |
| Intrusion nocturne | Blue team | Moyen | 200 |
| Trame parasite | Crypto | Difficile | 250 |
| Photo du mois | Forensic | Difficile | 250 |
| Le coffre | Reverse | Difficile | 300 |

## Avertissement

Toutes les vérifications ont lieu côté client : le but est de passer par la faille prévue, pas de lire le JavaScript de validation.
Les flags ne sont stockés qu'en empreintes SHA-256 ou chiffrés avec le secret à découvrir.
Organisation, personnes et données sont fictives.
