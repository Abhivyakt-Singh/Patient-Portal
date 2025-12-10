# Backend (Express + SQLite)

Quick start:

1. cd `backend`
2. npm install
3. npm start

API endpoints:
- `GET /api/documents` - list uploaded documents
- `POST /api/documents` - upload a document (form field `file`)

Notes:
- Uploaded files are stored in `backend/uploads/`.
- Database is `backend/data.sqlite` (created automatically).
- Run `migrations/init.sql` if you want to initialize manually.

Security & dev notes:
- CORS is enabled for development; adjust as needed in `server.js`.
- The upload endpoint is protected by a simple token. Set `SIMPLE_API_TOKEN` env var, otherwise the default token is `devtoken`.
	Example header: `Authorization: Bearer devtoken` or `x-api-key: devtoken`.

Serving frontend:
- If you build the frontend into `frontend/dist`, the backend will serve those static files automatically (single deployable app).

Health & readiness endpoints:
- `GET /health` — simple liveness check, returns `{ status: 'ok' }`.
- `GET /ready` — readiness check that verifies the database is accessible; returns `{ ready: true }` when DB responds.

Delete documents:
- `DELETE /api/documents/:id` — deletes a document record and the stored file. This endpoint is protected by the same simple token used for uploads (set `SIMPLE_API_TOKEN` or use `devtoken` for development).
