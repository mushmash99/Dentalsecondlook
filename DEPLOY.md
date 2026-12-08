# Deploy Dental Second Look on Vercel

The founder connects Vercel to this Origin repository. The app is a Next.js project. Vercel detects that and builds it with `next build`. No extra build command, output setting, or SQLite flag is required.

Reservations and page counts are stored in Postgres through the Neon serverless driver. They are not written to the local disk. On Vercel, a missing database does not take the site down: pages still render, page-count requests are ignored, and the reservation form shows a clear error. `/admin` still requires `ADMIN_PASSWORD`.

## Environment variables

Set these in the Vercel project under Settings → Environment Variables. Apply them to Production. Apply them to Preview as well if preview deployments should save reservations.

| Name | Required | What it is |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Yes, before anyone uses `/admin` | Password for the reservations page. At least 8 characters. Not a secret that belongs in the repo. |
| `DATABASE_URL` | Yes, before the form can save | Pooled Postgres connection string. The Neon integration in the Vercel dashboard sets this. |
| `POSTGRES_URL` | Only if `DATABASE_URL` is empty | Same role as `DATABASE_URL`. The older Vercel Postgres integration sets this name instead. |

The app reads `DATABASE_URL` first, then `POSTGRES_URL`. One of them is enough. Do not commit either value.

The public canonical URL is not an environment variable. It is `brand.url` in `src/config/site.ts`, currently `https://dentalsecondlook.com`. Change that string when the domain is purchased and connected. Until then, canonical links point at that host even if the live site is still on a `vercel.app` address.

## Steps

1. In Vercel, create a project and import this repository. Leave the framework preset on Next.js. Do not set a custom install, build, or output command.
2. In the new project, open Storage (or the Marketplace) and add **Neon**, which Vercel also lists as Postgres. Connect it to this project and to Production. That writes `DATABASE_URL` (and related Neon variables the app does not read). If the dashboard offers the older Vercel Postgres product instead, add that. It writes `POSTGRES_URL`.
3. Add `ADMIN_PASSWORD` in Settings → Environment Variables. Use a private value of at least 8 characters.
4. Deploy, or redeploy if the first build ran before the variables existed. Vercel only injects new variables on a new deployment.
5. Open the site. The home page should render with no database. Submit the reservation form and confirm it says the database has not been connected only if step 2 was skipped. After the database is connected, a reservation should succeed.
6. Open `/admin`, sign in with `ADMIN_PASSWORD`, and confirm the reservation is listed. Download CSV writes `dental-second-look-reservations.csv`.
7. When `dentalsecondlook.com` is purchased, add it as a domain on the Vercel project, then set `brand.url` in `src/config/site.ts` to `https://dentalsecondlook.com` if it is not already that value.

## Local check

```bash
cp .env.example .env.local
```

Put a Neon connection string in `DATABASE_URL` and a password in `ADMIN_PASSWORD`. Then:

```bash
npm install
npm run dev
```

Open http://127.0.0.1:43123. Without those two values the pages still render, `/admin` refuses to sign in, and the form explains that reservations are not being saved.
