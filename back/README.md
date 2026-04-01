# CGV Analyzer - Back-end

## Description

Le projet est découpé en trois sous-projets :

- extension chromium
- front-end
- back-end

Ci-dessous, le ReadMe concernant le back-end

## ️ Stack technique

- Framework back-end: NestJS
- ORM : Prisma
- Base de données : PostgreSQL
- Authentification : @nestjs/jwt avec passport-jwt

## Installation

### En local

- `npm i` : Installe les dépendances de l'application puis, via un script inclus, génère les connexions à la base de
  données (via Prisma)

### Via Docker

1. Bien renseigner le `.env` en fonction du `.env.example`
2. `docker compose up --build` : Permet de générer le container, avec installation des dépendances et connexion à la
   base de données.

## Lancement

`npm start` : Lance l'application en back, elle se retrouve disponible côté serveur à l'adresse : [http://[::1]:8080](http://[::1]:8080)

`npx prisma studio` : Permet d'afficher la BDD sur le navigateur

## Fonctionnement

L'extension chromium envoie les Conditions Générales de Vente sous le format d'un texte brut au back (via une API REST).
Ce texte passe dans une première fonction qui vérifie qu'il ne reste pas de caractères spéciaux ni de balises html ou
markdown.

Ce texte nettoyé est alors envoyé à une intelligence artificielle via un Agent (ici LangChain), avec un prompt
formalisé, et traité. L'IA fournit en réponse un JSON avec le texte traité.

Ce texte traité est alors trié et formaté pour être renvoyé pour l'affichage utilisateur et enregistré en base de données.

## API Endpoints

### Auth

| Méthode | Route            | Description     | Auth |
| ------- | ---------------- | --------------- | ---- |
| POST    | `/auth/register` | Créer un compte | ❌   |
| POST    | `/auth/login`    | Se connecter    | ❌   |

### Reports

| Méthode | Route           | Description                                          | Auth |
| ------- | --------------- | ---------------------------------------------------- | ---- |
| POST    | `/reports/text` | Analyser des CGV depuis du texte brut                | ✅   |
| POST    | `/reports/pdf`  | Analyser des CGV depuis un PDF                       | ✅   |
| GET     | `/reports`      | Récupérer tous les reports de l'utilisateur connecté | ✅   |
| GET     | `/reports/:id`  | Récupérer un report par son id                       | ✅   |
| DELETE  | `/reports/:id`  | Supprimer un report par son id                       | ✅   |

> Les routes marquées ✅ nécessitent un header `Authorization: Bearer <token>`.

> ⚠️ Pour l'instant la route POST `/reports/pdf` n'est pas consommée par l'extension car elle fait le travail de formatting en `text/plain`

## Structure du projet

L'application back-end du projet est organisée autour d'un module d'agent IA.
Les modules actuellement en place :

- **TextFormattingService** : Formatage du texte pour ne pas laisser de caractères spéciaux (sécurité supplémentaire par rapport au front)
- **AgentApiService** : Agent IA (Langchain) pour envoyer le texte et recevoir la réponse de l'IA (boîte noire)
- **AuthModule** : authentification (avec JWT et Passport)
- **ReportModule** : CRUD exposé par le controller et consommé par les fronts (seul point d'entrée avec l'AuthModule).

Le **ReportService** est un orchestrateur, il :

- appelle le `TextFormattingService` et récupère le texte formaté ;
- transmets le texte formaté à l'`AgentApiService` qui retourne un rapport en format JSON ;
- formate le rapport pour l'enregistrer en BDD, et retourne le JSON au front.

Il gère également la liste des rapports (`getReports`), la récupération du rapport par id (`getReport`), et la suppression d'un rapport (`deleteReport`).

## Améliorations prévues

- Possibilité de se déconnecter
- Rafraichissement du token de connexion (pour maintenir une connexion)
- Mise en place de tests unitaires des différentes fonctionnalités
- Mise en place de tests de non-régression
- Ajout des préférences utilisateur côté back
- Comparaison de deux analyses d'un même site et mise en évidence des différences

## Améliorations possibles

- Possibilité d'envoyer au front-end des rapports selon des filtres choisis
