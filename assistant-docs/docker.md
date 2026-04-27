# Docker Reference

## Purpose

Document Docker usage for the repository and provide deployment guidance.

## Current setup

- `docker-compose.yml` defines services:
  - `mongo`
  - `redis`
  - `backend`
  - `frontend`
- Backend uses `backend/Dockerfile`.
- Frontend uses `frontend/Dockerfile`.

## Assistant guidance

- When asked about local deployment, recommend `docker compose up -d` from the repository root.
- Mention environment files: `backend/.env.example` and `frontend/.env.local.example`.
- For Dockerfile changes, keep images minimal using `node:20-alpine` and avoid unnecessary build steps.
- For production scalability, suggest separate build and run stages only when requested.
