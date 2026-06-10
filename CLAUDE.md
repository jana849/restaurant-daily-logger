# Restaurant Daily Logger

## Purpose
A minimal full-stack app for logging a restaurant's daily performance (sales,
customer count, sector) and viewing aggregated totals and a chart on a
dashboard. Built as an internship assignment.

## Stack
- **Backend**: Node.js + Express, in `server/`
- **Database**: SQLite via the built-in `node:sqlite` module (no native
  dependencies/build tools required). DB file is `server/logger.db`
  (gitignored, created automatically on first run).
- **Frontend**: Vite + vanilla JS + Chart.js, in `client/`
- **Tests**: Vitest + Supertest, in `server/tests/`

## Schema
Single table `daily_log`, one row per date:

```sql
CREATE TABLE daily_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL UNIQUE,   -- YYYY-MM-DD
  sector TEXT NOT NULL,        -- e.g. "Dine-in", "Takeout", "Delivery"
  sales REAL NOT NULL,
  customers INTEGER NOT NULL
);
```

## API
- `POST /api/log` — body `{ date, sector, sales, customers }`. Upserts by
  `date` (one entry per day; re-posting the same date overwrites it). Returns
  the saved row, status 201.
- `GET /api/summary` — returns `{ totalSales, totalCustomers, totalEntries,
  records }`, where `records` is all rows ordered by date ascending (used to
  drive the dashboard chart).

## Conventions
- Server code is ESM (`"type": "module"`).
- `node:sqlite` is imported via `process.getBuiltinModule("node:sqlite")`
  rather than a static `import` — Vitest/Vite's builtin-module resolver
  doesn't yet recognize `node:sqlite`, and this avoids a resolution error.
- `createApp(db)` / `createDb(filename)` are factory functions so tests can
  inject an in-memory database (`createDb(":memory:")`).
- Frontend talks to the API at `http://localhost:3001` (hardcoded
  `API_BASE` in `client/src/main.js`).

## Running locally
```bash
# Backend (http://localhost:3001)
cd server
npm install
npm start

# Frontend (http://localhost:5173)
cd client
npm install
npm run dev
```

## Testing
```bash
cd server
npm test
```
