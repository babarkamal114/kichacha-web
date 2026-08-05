# Kichacha Web

Marketing site, organizer portal, and public **Support** page (`/support`).

## Environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set the Railway backend URL:

```env
NEXT_PUBLIC_API_BASE_URL=https://kichacha-backend-production.up.railway.app
```

**Production (Vercel/hosting):** add the same `NEXT_PUBLIC_API_BASE_URL` in your hosting dashboard, then redeploy.

## Railway CORS (required for /support)

On Railway, set `CORS_ORIGINS` on the backend to include your web origins, for example:

```env
CORS_ORIGINS=http://localhost:3000,https://kichacha.com,https://www.kichacha.com
```

Redeploy the backend after updating.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000/support](http://localhost:3000/support) to test support tickets.

## Support API

The support page calls same-origin Next.js routes (no browser CORS):

- `POST /api/support/tickets` → proxies to Railway
- `GET /api/support/tickets/:ticketNumber?email=` → proxies to Railway

Ensure the `support_tickets` migration has been applied to Supabase.
