# API REST Node.js/Express/MongoDB

## Setup

1. Copier `.env.example` en `.env` et remplir les variables.
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Lancer en dev :
   ```bash
   npm run dev
   ```

## Variables d'environnement
- `MONGODB_URI` : URL MongoDB
- `JWT_SECRET` : Clé secrète JWT
- `PORT` : Port du serveur

## Endpoints principaux
- `GET /health` : Test rapide
- `POST /auth/register` : Inscription
- `POST /auth/login` : Connexion
- `GET /auth/me` : Infos utilisateur (JWT)
- CRUD `/products`, `/users`, ...

## Exemples curl
```bash
curl http://localhost:3000/health
curl -X POST http://localhost:3000/auth/register -H 'Content-Type: application/json' -d '{"email":"a@a.com","password":"123456"}'
```
