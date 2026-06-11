# Fuzzy Search Demo

A full-stack demo app showcasing fuzzy search over a dataset of 60+ programming languages, frameworks, and tools. Typos and partial names are handled gracefully.

**Stack:** React + MUI · FastAPI · rapidfuzz · Docker

![search demo](https://placehold.co/800x400?text=Fuzzy+Search+Demo)

---

## Features

- Fuzzy matching via [`rapidfuzz`](https://github.com/maxbachmann/RapidFuzz) (`WRatio` scorer)
- Results ranked by match score with a color-coded progress bar
- Searches 60+ tech terms: languages, frameworks, databases, cloud tools
- Tolerates misspellings (e.g. `"pytohn"`, `"reakt"`, `"kubrnetes"`)
- Enter key or button to trigger search

---

## Project Structure

```
demo-fuzzy-search/
├── backend/
│   ├── main.py             # FastAPI app — /api/search and /api/health
│   ├── requirements.txt
│   ├── Dockerfile          # Production
│   └── Dockerfile.dev      # Development (--reload)
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx         # MUI theme
│   │   └── components/
│   │       └── SearchDemo.jsx
│   ├── vite.config.js      # Proxies /api → backend
│   ├── nginx.conf          # Production SPA + API proxy
│   ├── Dockerfile          # Multi-stage: build → nginx
│   └── Dockerfile.dev      # Vite dev server (HMR)
├── docker-compose.yml      # Production
└── docker-compose.dev.yml  # Development
```

---

## Getting Started

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose v2

### Development

Hot-reload enabled for both the frontend (Vite HMR) and backend (uvicorn `--reload`). Source files are mounted as volumes so changes reflect immediately without rebuilding.

```bash
docker compose -f docker-compose.dev.yml up --build
```

| Service  | URL                              |
|----------|----------------------------------|
| Frontend | http://localhost:3000            |
| Backend  | http://localhost:8000            |
| API docs | http://localhost:8000/docs       |

### Production

Frontend is compiled to static files and served by nginx. The backend runs without hot-reload.

```bash
docker compose up --build
```

| Service | URL                   |
|---------|-----------------------|
| App     | http://localhost:80   |

---

## API

### `GET /api/search`

| Parameter | Type   | Default | Description                     |
|-----------|--------|---------|---------------------------------|
| `q`       | string | `""`    | Search query                    |
| `limit`   | int    | `10`    | Max results (1–50)              |

**Example request:**
```bash
curl "http://localhost:8000/api/search?q=pytohn&limit=5"
```

**Example response:**
```json
{
  "query": "pytohn",
  "results": [
    { "name": "Python", "score": 86.7 },
    { "name": "PyTorch", "score": 72.3 },
    ...
  ],
  "total": 5
}
```

### `GET /api/health`

Returns `{ "status": "ok" }` — used by Docker healthcheck.

---

## Tech Choices

| Concern | Choice | Reason |
|---------|--------|--------|
| Fuzzy matching | `rapidfuzz` | Faster and more accurate than `fuzzywuzzy`; `WRatio` handles partial matches and transpositions well |
| Frontend bundler | Vite | Fast HMR, native ESM, minimal config |
| Production frontend server | nginx | Handles SPA routing (`try_files`) and proxies `/api` to the backend container |
| Dev API proxy | Vite proxy | Routes `/api` calls to `http://backend:8000` inside the Docker network |
