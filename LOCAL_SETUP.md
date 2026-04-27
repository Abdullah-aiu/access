# Local Setup Guide

This document explains how to run the full stack project locally with Docker.

## Prerequisites

- Docker Desktop installed and running
- Node.js and npm installed (for optional local development without Docker)

## Environment files

Create the following files from the examples:

- `backend/.env`
- `frontend/.env.local`

### `backend/.env`

```env
NODE_ENV=development
PORT=3001
MONGO_URI=mongodb://root:example@mongo:27017/access?authSource=admin
REDIS_URL=redis://redis:6379
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### `frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Run with one command

From the repository root, run:

```bash
bash run-local.sh
```

This script:

- creates `backend/.env` from `backend/.env.example` if missing
- creates `frontend/.env.local` from `frontend/.env.local.example` if missing
- starts the Docker Compose stack with `docker compose up -d --build`

This starts:

- `mongo` using `mongo:6.0`
- `redis` using `redis:7`
- `backend` using `backend/Dockerfile`
- `frontend` using `frontend/Dockerfile`

## Verify services

- Backend: http://localhost:3001
- Frontend: http://localhost:3000

## Stop services

```bash
docker compose down
```

## Optional: Run backend locally without Docker

From `backend/`:

```bash
npm install
npm run start:dev
```

Then visit the backend at `http://localhost:3001`.

## Optional: Run frontend locally without Docker

From `frontend/`:

```bash
npm install
npm run dev
```

Then visit the frontend at `http://localhost:3000`.

## Notes

- The Docker Compose setup uses a named volume for MongoDB data persistence: `mongo-data`.
- If you want host-mounted MongoDB storage, update `docker-compose.yml` volume mapping to `./data/mongo:/data/db`.
- Make sure Cloudinary variables are set before uploading files.
