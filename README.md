# Kazi Katanga — Version 1 (serveur + base de données)

Projet de démarrage pour publier et consulter des offres d'emploi à Lubumbashi, Likasi et Kolwezi.

## Fichiers inclus
- `index.html` : interface dans `public/`
- `styles.css` : mise en forme dans `public/`
- `app.js` : JavaScript du navigateur dans `public/`
- `server.js` : serveur Node.js / Express et routes API
- `db.js` : création et accès à la base SQLite
- `package.json` : dépendances et commandes
- `kazi-katanga.sqlite` : créé automatiquement au premier démarrage

## Lancer le projet sur un ordinateur
Installer Node.js 18 ou plus récent, ouvrir un terminal dans ce dossier, puis exécuter :

```bash
npm install
npm start
```

Ouvrir ensuite `http://localhost:3000`.

## Important pour GitHub
GitHub sert à héberger le code. GitHub Pages ne peut pas exécuter `server.js` ni héberger SQLite. Pour que les annonces soient partagées entre utilisateurs, il faudra déployer le serveur Node.js et sa base de données sur un hébergeur compatible. Ne mets pas la base de données contenant des informations personnelles dans un dépôt public.

## Limites actuelles
Cette V1 permet de consulter les offres et d'en publier de nouvelles dans une base SQLite sur le serveur. Les annonces de démonstration sont fictives. Les comptes utilisateurs, SMS/OTP, messagerie privée, profils candidats et pièces jointes CV ne sont pas encore implémentés.

## Sécurité avant lancement réel
- Ne collecte pas de carte d'électeur : elle n'est pas nécessaire pour chercher un emploi.
- N'affiche pas publiquement les numéros privés ni les CV.
- Vérifie l'identité des recruteurs et modère les offres avant publication.
- Ajoute une authentification sécurisée, une politique de confidentialité, la suppression de compte et des sauvegardes avant toute utilisation publique.
- Les contacts publiés par les recruteurs doivent être des contacts professionnels fournis avec leur accord.
