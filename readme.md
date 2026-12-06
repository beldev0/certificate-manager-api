
```markdown
# API de Gestion des Demandes d'Actes Administratifs

API REST développée avec **Node.js**, **Express** et **PostgreSQL** permettant aux usagers de déposer et suivre leurs demandes d'actes administratifs, et aux agents/administrateurs de les instruire.

---

## Fonctionnalités implémentées

### Types d'actes pris en charge
* `CA` : Certificat / Acte de naissance
* `CJ` : Casier judiciaire
* `CR` : Certificat de résidence

### Cycle de vie d'une demande
Une demande est créée avec le statut `pending` (déposée) et ne peut évoluer que vers :
* `validated` (validée)
* `rejected` (rejetée — nécessite obligatoirement un motif enregistré dans `rejection_reason`)

Une fois validée ou rejetée, la demande devient immuable.

---

## Prérequis

* **Docker** & **Docker Compose** (recommandé)
* Ou en local : **Node.js** (v18+) et **PostgreSQL** (v18+)

---

## Installation et Lancement

### 1. Configuration des variables d'environnement

Créez un fichier `.env` à la racine du projet et en suivant le squelette dans .env.example et remplir les champs du fichier .env


### 2. Lancement avec Docker Compose

Démarrez la base de données PostgreSQL et l'application Node.js :

```bash
docker compose up -d --build

````

Pour arrêter les conteneurs :

```bash
docker compose down

```

---

## Documentation des Routes API

*(Note : Adaptez les préfixes `/api/auth`, `/api/admin`, `/api/requests` selon le montage effectué dans `src/app.js`).*

### 1. Authentification (`/api/auth`)

| Méthode | Endpoint | Accès | Description | Body / Cookies |
| --- | --- | --- | --- | --- |
| `POST` | `/create-password` | Public | Active un compte agent en définissant son mot de passe via le code reçu par mail (valide 1h). | `{ "code": "123456", "password": "********" }` |
| `POST` | `/login` | Public | Connecte un utilisateur. Retourne l'`accessToken` dans le JSON et place le `refreshToken` en cookie `httpOnly`. | `{ "email": "agent@gouv.bj", "password": "********" }` |
| `POST` | `/refresh` | Public (Cookie) | Renouvelle l'`accessToken` et le `refreshToken` à partir du cookie `refreshToken`. | Cookie `refreshToken` |
| `POST` | `/logout` | Authentifié | Déconnecte l'utilisateur et supprime le cookie `refreshToken`. | Header `Authorization: Bearer <token>` |

---

### 2. Administration (`/api/admin`)

| Méthode | Endpoint | Accès | Description | Body |
| --- | --- | --- | --- | --- |
| `POST` | `/create-agent` | Admin (`Bearer`) | Crée un compte agent, génère un code à 6 chiffres et envoie le mail d'activation. | `{ "email": "nouvel.agent@gouv.bj" }` |


### 3. Demandes d'actes (`/api/requests`)

| Méthode | Endpoint | Accès | Description | Paramètres / Body |
| --- | --- | --- | --- | --- |
| `POST` | `/` | Public | Dépose une nouvelle demande d'acte administratif. | `{ "npi": "1234567890", "type": "CA", "number": 2 }` |
| `GET` | `/npi/:npi` | Public | Consulte les 30 dernières demandes d'un usager (de la plus récente à la plus ancienne), avec filtre facultatif par statut. | Paramètre : `npi` (10 chiffres) — Query : `?status=pending\|validated\|rejected` |
| `GET` | `/:id` | Public | Suit l'évolution d'une demande par son UUID (inclut `rejection_reason` si rejetée). | Paramètre URL : `id` (UUID) |
| `GET` | `/` | Authentifié | Liste toutes les demandes (paginées par 20) avec les motifs de rejet éventuels. | Query : `?page=1` |
| `PATCH` | `/:id/status` | Authentifié | Fait évoluer le statut d'une demande `pending` vers `validated` ou `rejected`. | `{ "status": "validated" }` ou `{ "status": "rejected", "reason": "NPI illisible" }` |




## Architecture du projet

```text
├── docker-compose.yaml
├── Dockerfile
├── init-scripts/
│   └── create-db.sql
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── nodemailer.config.js
    ├── db/
    │   ├── conn.js
    │   ├── check-db-conn.js
    │   ├── migrations/
    │   └── seed/
    ├── lib/
    │   ├── jwt.js
    │   └── mailer.js
    ├── middlewares/
    │   ├── isAdmin.middleware.js
    │   ├── isAuthenticated.middleware.js
    │   └── validator.middleware.js
    ├── modules/
    │   ├── admin/
    │   ├── auth/
    │   └── requests/
    ├── templates/
    │   └── mail-template-generator.js
    └── validators/
        ├── admin.validators.js
        ├── auth.validators.js
        └── requests.validators.js

```

