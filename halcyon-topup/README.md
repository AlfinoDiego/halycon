# HALCYON — Gaming Top Up

A frontend-only React + TypeScript gaming top-up storefront. Backend integration is intentionally deferred; demo account, wallet, orders, favorites and notifications are stored in the browser with Zustand + localStorage.

## Run locally

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

Import this repository into Vercel. Framework: **Vite**. Build command: `npm run build`. Output directory: `dist`.

## Offline / PWA

The app uses `vite-plugin-pwa` and generates the web app manifest and service worker during production build. Open the deployed HTTPS site or localhost online once, then install/cache it before testing offline. Service workers do not work from `file://`.

## Frontend demo limitations

- Login and registration are local demonstrations, not secure authentication.
- Wallet balances and checkout are simulated. No real payment is processed.
- Demo data is stored in this browser only.
- Supabase can be integrated later for real authentication, catalog, orders and user data.
