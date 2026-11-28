# श्रयम हॉस्पिटल – Website

React + Vite website for Shrayam Hospital (बच्चों का अस्पताल), Muzaffarnagar.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

All hospital details (phones, email, address, services) are at the top of `src/App.jsx`.

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. On https://vercel.com → **Add New → Project** → import the repo.
   Vercel auto-detects Vite (Build: `npm run build`, Output: `dist`). Click **Deploy**.

## Connect GoDaddy domain

1. Vercel → Project → **Settings → Domains** → add `yourdomain.com` (and `www.yourdomain.com`).
2. GoDaddy → **My Products → Domain → DNS → Manage DNS** and add the records Vercel shows, typically:

   | Type  | Name | Value                  |
   |-------|------|------------------------|
   | A     | @    | `76.76.21.21`          |
   | CNAME | www  | `cname.vercel-dns.com` |

   Delete any existing conflicting `A` record for `@` (e.g. GoDaddy "Parked") and `CNAME` for `www`.
3. Wait for DNS to propagate (minutes to a few hours). Vercel issues HTTPS automatically.

Always use the exact values Vercel shows on the Domains page, in case they change.
