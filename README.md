# Restaurant Daily Logger

A minimal full-stack app for logging a restaurant's daily performance
(sales, customer count, sector) and viewing aggregated totals and a chart
on a dashboard.

## Stack
- **Backend**: Node.js + Express + `node:sqlite` (`server/`)
- **Frontend**: Vite + vanilla JS + Chart.js (`client/`)
- **Tests**: Vitest + Supertest (`server/tests/`)

See [CLAUDE.md](CLAUDE.md) for the schema, API reference, and conventions.

## Running locally

**Backend** (http://localhost:3001):
```bash
cd server
npm install
npm start
```

**Frontend** (http://localhost:5173):
```bash
cd client
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Testing
```bash
cd server
npm test
```
