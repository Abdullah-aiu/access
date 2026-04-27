# Cloudinary Reference

## Purpose

Capture how Cloudinary is integrated in this repository and how the assistant should handle Cloudinary-related tasks.

## Current setup

- Backend uses `cloudinary` and `multer-storage-cloudinary` packages.
- Environment variables are stored in `backend/.env.example`:
  - `CLOUDINARY_CLOUD_NAME`
  - `CLOUDINARY_API_KEY`
  - `CLOUDINARY_API_SECRET`
- The backend exposes a file upload endpoint at `POST /files/upload`.

## Assistant guidance

- When asked about file uploads, reference the backend file upload controller and Cloudinary service.
- Prefer using the existing Cloudinary service wrapper in `backend/src/common/cloudinary/cloudinary.service.ts`.
- Do not duplicate Cloudinary configuration logic unless adding a new feature.
- For UI work, mention that the frontend currently has an upload placeholder at `frontend/app/upload/page.tsx`.
