# Pulseboard — Next.js App Router + XeAuth Starter

The Next.js App Router project from the XeAuth authentication tutorial.

## Quick Start

1. **Create an app in XeAuth** at [xeauth.com](https://xeauth.com):
   - Open **Apps & Keys** → **New App**.
   - Add `http://localhost:3000/api/auth/callback` under **Allowed Redirect URIs**.
   - Copy your **Client ID** and **OAuth Client Secret** from **Keys & Secrets**.

2. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in `NEXT_PUBLIC_XEAUTH_CLIENT_ID` and `XEAUTH_CLIENT_SECRET` in `.env.local`.

3. **Install dependencies & run:**
   ```bash
   npm install
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) and click **Open Dashboard** — Edge middleware will redirect unauthenticated visitors to `/login`.

## Key Files
- `app/api/auth/[...xeauth]/route.ts` — Auto-mounted XeAuth OAuth 2.1 route handlers (`login`, `callback`, `refresh`, `me`, `logout`) with HttpOnly cookies.
- `middleware.ts` — Stateless Edge RS256 JWKS middleware (`createXeAuthMiddleware`).
- `app/providers.tsx` — Client `<XeAuthProvider>` wrapper mounted in `app/layout.tsx`.
- `app/login/page.tsx` — Drop-in `<XeAuthWidget />` login & sign-up UI.
- `app/dashboard/page.tsx` — Protected workspace dashboard displaying the verified session.
# pulseboard-nextjs-demo
