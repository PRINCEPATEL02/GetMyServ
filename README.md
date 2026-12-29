# GetMyServ – Service Providers

A Full-Stack Developer Intern assessment project by Prince Patel. It lists 10 fictional service providers from a REST API, with search and category filtering.

## Features
Search by name, category or city (ignores case and extra spaces), category filter, match count, clear filters, loading, empty and error states with retry, responsive 3/2/1 column grid.

## Stack
React (Vite), standard CSS, Node.js, Express, MySQL-compatible SQL, Postman, Git.

## Folders
- `frontend/src`: components, API service, App
- `backend`: server, route, sample data
- `database`: SQL task
- `testing`, `postman`, `docs`

## Run (Windows, macOS, Linux)
Needs Node.js 22.12 or newer.

Terminal 1:

    cd backend
    npm install
    npm start

Terminal 2:

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173. Production build: `npm run build`.

## Environment variables
Optional. Copy `.env.example` to `.env` (Windows: `copy .env.example .env`).
- Backend: `PORT` (5000), `CLIENT_ORIGIN` (http://localhost:5173)
- Frontend: `VITE_API_URL` (http://localhost:5000)

## API
`GET /api/providers` returns 200 and a JSON array of `{ id, name, category, city, description }`. Unknown routes return 404 `{ "error": "Route not found" }`.

## SQL
Run `database/providers.sql` in an empty MySQL database. It creates the table, inserts the data and counts providers by city: Ahmedabad 3, Surat 3, Vadodara 2, Rajkot 2.

## Testing
See `testing/`. For Postman: start the backend, click Import, choose `postman/GetMyServ.postman_collection.json`, and send both requests. The `baseUrl` collection variable is configurable. Screenshot each response with status, body and the Test Results tab visible (check Test Results separately if needed).

## AI assistance
Built with help from Claude. See `docs/AI_USAGE.md`.
