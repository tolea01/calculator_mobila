# Calculator Mobila

A full-stack furniture quotation and order management application with:
- **Frontend**: React (Create React App)
- **Backend**: Strapi v4 (SQLite by default)

This repository includes production-ready Docker setup and a GitHub Actions CI/CD pipeline.

## Architecture

- `src/` — React client application.
- `strapi/` — Strapi CMS/API for business entities (orders, materials, costs, services, customers, details).
- `Dockerfile` — Production image for frontend (React build served by Nginx).
- `strapi/Dockerfile` — Production image for backend.
- `docker-compose.yml` — Local orchestration for frontend + backend.
- `.github/workflows/ci-cd.yml` — CI/CD pipeline.

## Prerequisites

- Node.js **20.x**
- npm **9+**
- Docker + Docker Compose plugin

## Local Development (without Docker)

### 1) Frontend
```bash
npm ci
npm start
```
Frontend runs on `http://localhost:3000`.

### 2) Backend (Strapi)
```bash
cd strapi
npm ci
npm run develop
```
Backend runs on `http://localhost:1337`.


## Environment Configuration

This project uses environment variables for both frontend and backend.

### Frontend (`.env`)
Create a `.env` in the repository root (or copy from `.env.example`):

```env
REACT_APP_SERVER_URL=http://localhost:1337/api
```

Used by the React app to call Strapi APIs.

### Backend (`strapi/.env`)
Create `strapi/.env` (or copy from `strapi/.env.example`) with at least:

```env
HOST=0.0.0.0
PORT=1337
NODE_ENV=development
APP_KEYS=changeMe1,changeMe2,changeMe3,changeMe4
API_TOKEN_SALT=changeMeApiTokenSalt
ADMIN_JWT_SECRET=changeMeAdminJwtSecret
TRANSFER_TOKEN_SALT=changeMeTransferTokenSalt
JWT_SECRET=changeMeJwtSecret
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

> In production, always use strong secrets and store them in a secure secret manager (or GitHub Secrets for CI/CD).

## Production-like Run with Docker Compose

From repository root:

```bash
docker compose up --build -d
```

Services:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:1337`

Stop services:
```bash
docker compose down
```

Reset containers + volumes:
```bash
docker compose down -v
```

## Docker Configuration Details

### Frontend Dockerfile
- Multi-stage build for small runtime image.
- Uses Node 20 Alpine to build static assets.
- Serves compiled app with Nginx on port `80`.

### Backend Dockerfile
- Uses Node 20 Alpine.
- Installs production dependencies.
- Builds Strapi admin panel and starts Strapi on port `1337`.

### Environment Variables (backend)
Configured in `docker-compose.yml`:
- `HOST`, `PORT`, `NODE_ENV`
- `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `JWT_SECRET`
- `DATABASE_CLIENT`, `DATABASE_FILENAME`

> **Important:** Replace placeholder secrets with strong values before deploying.

## CI/CD (GitHub Actions)

Pipeline file: `.github/workflows/ci-cd.yml`

### Trigger Rules
- Pull requests targeting `main`
- Pushes to `main`

### Jobs
1. **frontend-ci**
   - Installs frontend dependencies.
   - Builds React app.

2. **backend-ci**
   - Installs Strapi dependencies.
   - Builds Strapi admin/backend.

3. **docker** *(only on push to `main`)*
   - Builds Docker images.
   - Pushes images to **GitHub Container Registry (GHCR)**:
     - `ghcr.io/<owner>/<repo>/frontend:latest`
     - `ghcr.io/<owner>/<repo>/backend:latest`

## Deployment Notes

- The provided workflow is registry-ready and can be extended with deployment jobs (e.g., VPS via SSH, Kubernetes, ECS, Azure Web App).
- For production:
  - Store all secrets in GitHub Secrets.
  - Use a managed database if moving beyond SQLite.
  - Put Strapi behind a reverse proxy (Nginx/Traefik) with TLS.
  - Add health checks and monitoring.

## Useful Commands

### Frontend
```bash
npm run build
npm test
```

### Backend
```bash
cd strapi
npm run build
npm run start
```

### Docker
```bash
docker compose ps
docker compose logs -f frontend
docker compose logs -f backend
```

## License

Internal/project-specific unless otherwise specified.
