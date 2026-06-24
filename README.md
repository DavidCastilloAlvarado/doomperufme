# Doom Perú

Countdown to the Peruvian Presidential Inauguration on July 28, 2026.

## Status

- **Framework:** Next.js 16.2.9
- **Runtime:** Node.js 22 (Alpine)
- **Deployment:** Docker / GCP Cloud Run

## Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Docker

Build and run with Docker Compose:

```bash
docker compose up --build
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Build & Test

```bash
npm run build   # Production build
npm run test    # Run unit tests
npm run lint    # Lint code
```

## Features

- Countdown timer to July 28, 2026, 12:00 PM (Peru Time)
- Duality section (Construcción / Destrucción)
- Google Analytics integration
- Responsive design
