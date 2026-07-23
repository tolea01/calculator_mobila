# Furniture Calculator

A full-stack application for calculating furniture quotations and managing furniture orders.

The project includes:

- a React frontend for managing orders, materials, services, costs, and details;
- a Strapi v4 backend for the API and data storage;
- SQLite as the default local database;
- Docker configuration for running the full application quickly;
- PDF generation for created orders.

## Features

- Create, edit, and delete orders.
- Create, edit, and delete materials.
- Create, edit, and delete services.
- Create, edit, and delete costs.
- Create, edit, and delete furniture details/accessories.
- Automatically calculate order totals based on materials, services, costs, and discount.
- Search through the main lists.
- Export simple and detailed PDF documents for orders.
- Automatically seed demo data when the backend starts for the first time.

## Technologies

- React 18
- Create React App
- React Router
- React Bootstrap
- Axios
- React Hook Form
- React PDF
- Strapi 4.15
- SQLite
- Docker and Docker Compose
- Nginx for serving the production frontend container

## Project Structure

```text
calculator_mobila/
  src/                    React frontend application
  public/                 Frontend public files
  strapi/                 Strapi backend
  strapi/src/api/         API models, routes, controllers, and services
  Dockerfile              Docker image for the frontend
  strapi/Dockerfile       Docker image for the backend
  docker-compose.yml      Frontend + backend orchestration
  nginx.conf              Nginx configuration for React routes
  .env.example            Frontend environment example
```

## Requirements

The recommended way to run the project is with Docker.

For Docker:

- Docker Desktop
- Docker Compose plugin

For running without Docker:

- Node.js 20.x
- npm 9+

Important: the Strapi backend uses `better-sqlite3`. On Windows, installation may fail with Node.js 22 if Visual Studio Build Tools are not installed. For local development without Docker, Node.js 20 is recommended.

## Quick Start With Docker

From the project root:

```bash
docker compose up --build -d
```

The application will be available at:

- Frontend: http://localhost:3000
- Strapi backend: http://localhost:1337
- Strapi admin: http://localhost:1337/admin

Check running containers:

```bash
docker compose ps
```

Stop containers:

```bash
docker compose down
```

Reset containers and Docker volumes:

```bash
docker compose down -v
```

The `-v` option removes the SQLite volume used by Strapi. On the next startup, demo data will be created again.

## Local Development Without Docker

### 1. Frontend Setup

Create a `.env` file in the project root:

```env
REACT_APP_SERVER_URL=http://localhost:1337/api
```

Install dependencies and start the frontend:

```bash
npm ci
npm start
```

The frontend runs at:

```text
http://localhost:3000
```

### 2. Strapi Backend Setup

Create `strapi/.env`:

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

Then start the backend:

```bash
cd strapi
npm ci
npm run develop
```

The backend runs at:

```text
http://localhost:1337
```

## Demo Data

When the backend starts, `strapi/src/index.js` runs bootstrap logic and automatically creates demo data if it does not already exist.

The demo data includes:

- materials such as `PAL Alb Kronospan 18mm`, `MDF Vopsit Mat`, and `Cant ABS 2mm`;
- services such as `Debitare PAL`, `Aplicare Cant ABS`, and `Montaj mobilier`;
- costs such as `Suruburi si dibluri`, `Adeziv D3`, and `Combustibil livrare`;
- demo customers;
- demo orders.

The bootstrap logic also enables public API permissions required by the React frontend. This allows the frontend to read, create, update, and delete data without logging in to the Strapi admin panel.

## Main API Endpoints

The frontend communicates with Strapi through the URL configured in `REACT_APP_SERVER_URL`.

Used endpoints:

```text
/api/orderrs
/api/materials
/api/services
/api/costs
/api/details
/api/customers
```

## Build

Build the frontend:

```bash
npm run build
```

Build the backend:

```bash
cd strapi
npm run build
```

## Useful Commands

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f frontend
docker compose logs -f backend
docker compose down
```
