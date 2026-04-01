# CGV Analyzer - Back-end

## Description

Le projet est découpé en trois sous-projets :

- extension chromium
- front-end
- back-end

Ci-dessous, le ReadMe concernant le back-end

## ️ Stack technique

* Framework back-end: NestJS
* ORM : Prisma
* Base de données : PostgreSQL
* Authentification : @nestjs/jwt avec passport-jwt

## Installation

### En local

- `npm i` : Installe les dépendances de l'application puis, via un script inclus, génère les connexions à la base de
  données (via Prisma)

### Via Docker

1. `docker compose up --build` : Permet de générer le container, avec installation des dépendances et connexion à la
   base de données.

## Lancement

`npm start` : Lance l'application en back, elle se retrouve disponible côté serveur à l'adresse
[http://[::1]:8080](http://[::1]:8080)

## Fonctionnement

L'extension chromium envoie les Conditions Générales de Vente sous le format d'un texte brut au back (via une API REST).
Ce texte passe dans une première fonction qui vérifie qu'il ne reste pas de caractères spéciaux ni de balises html ou
markdown.

Ce texte nettoyé est alors envoyé à une intelligence artificielle via un Agent (ici LangChain), avec un prompt
formalisé, et traité. L'IA fournit en réponse un JSON avec le texte traité.

Ce texte traité est alors trié et formaté pour être renvoyé pour l'affichage utilisateur.

## API

### `POST (<url>, body)`

Body -> de quoi il est composé, son type
réponse attendue + exemple court

### `GET (<url>)`

Ce que fait l'url + ce qu'elle renvoie (avec un exemple court)

## Structure du projet

L'application back-end du projet est organisée autour d'un module d'agent IA.
Les modules actuellement en place :

- Authentification
- Formatage du texte pour ne pas laisser de caractères spéciaux
- Agent IA pour envoyer le texte et recevoir la réponse de l'IA
- Formatage de la réponse pour la mettre en format de "rapport" nécessaire au front-end

## Améliorations prévues

- Possibilité de se déconnecter
- Rafraichissement du token de connexion (pour maintenir une connexion)
- Mise en place de tests unitaires des différentes fonctionnalités
- Mise en place de tests de non-régression

## Améliorations possibles

- Possibilité d'envoyer au front-end l'historique des rapports déjà effectués
- Possibilité d'envoyer au front-end des rapports selon des filtres choisis
