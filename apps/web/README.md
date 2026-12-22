# Thailand Digital Market Twin — Web Interface

Trilingual (`EN` / `ไทย` / `中文`) Next.js static research workspace for the Thailand Digital Market Twin Master's thesis prototype.

## Local Development

```bash
npm install
npm run dev
```

Configure `.env.local` if pointing to a custom FastAPI backend endpoint:

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:8080
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Static Build

```bash
npm run build
```

Exports static assets to `out/` for deployment on Cloudflare Pages (`https://thailand-market-twin-academic.pages.dev`).
