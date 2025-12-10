# Frontend (React)

This is a minimal React scaffold (uses Vite recommended).

Quick start:

1. cd `frontend`
2. npm install
3. npm run start

The example components talk to `GET /api/documents` and `POST /api/documents`.

In production you would build the frontend and serve the static assets from a web server.

Development proxy:
- A Vite dev server proxy is configured in `vite.config.js` to forward `/api` and `/uploads` requests to `http://localhost:4000` (the backend). Run the backend on port 4000 and the frontend on port 3000.

Files added for Vite:
- `index.html` - Vite entry
- `vite.config.js` - dev server + proxy config
