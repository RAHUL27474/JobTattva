# JobTattva

Monorepo architecture:
- `client/` : Next.js web app
- `server/` : Express API

## Quick start (local)

### 1) Run server
```bash
cd server
npm install
npm run dev
```

### 2) Run client
```bash
cd client
npm install
npm run dev
```

## Docker
From repo root:
```bash
docker compose up --build
```

- Next.js will run on `http://localhost:3000`
- Express API will run on `http://localhost:4000`

