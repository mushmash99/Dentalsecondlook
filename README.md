# FairPlan Dental

A small marketing site to test demand for an asynchronous, dentist-reviewed treatment-plan service. Visitors can compare two offers and reserve a spot. The site does not take payment or health records.

The brand name and both prices live in [`src/config/site.ts`](src/config/site.ts). Review quotes, when Dr. Streitz supplies them, go in [`src/data/testimonials.ts`](src/data/testimonials.ts). Leave those slots blank until the words are real.

Type is self-hosted in `src/fonts`: Bricolage Grotesque for headings and Hanken Grotesk for text, both under the SIL Open Font License (`src/fonts/OFL.txt`).

The sample radiograph report on both offer pages is [`src/data/sample-report.ts`](src/data/sample-report.ts). Tooth findings, the summary, and marker positions are edited there. To use a different X-ray, put the file in `public/radiographs/`, point `radiograph.src` at it, replace the credit, and move the marker coordinates. Leave clinical fields blank until they are real.

## Offers

| Page | Offer | Fee |
| --- | --- | --- |
| `/implants` | Implant Quote Review | US$39 |
| `/treatment-plan` | Treatment Plan Review | US$19 |

Prices are in USD. The report is educational worldwide. A clinical second opinion is available only to Florida and Illinois residents.

## Run locally

Requires Node.js 22.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123).

Set the admin password in `.env.example`. Change it before anyone else can reach the site.

## Reservations and stats

- Sign in at [http://127.0.0.1:43123/admin](http://127.0.0.1:43123/admin).
- The page shows page views, “Get my review” clicks, and completed reservations for `/`, `/implants`, and `/treatment-plan`.
- **Download CSV** exports every reservation.
- The database file is `data/fairplan.sqlite` (or `DATA_DIR` if you set it). It is created on first use and is not committed.

A page view is recorded when someone opens the home page or either offer. A CTA click is recorded when they press “Get my review” or choose an offer on the home page. Reservations are the form submissions.

## Deploying publicly

This app stores data in a SQLite file. Use a host with a persistent disk. A default serverless deploy (for example Vercel without an attached database) will lose reservations when the instance shuts down.

1. Use Node.js 22. The npm scripts set `NODE_OPTIONS=--experimental-sqlite`, which this Node version needs for the built-in SQLite module.
2. Set `ADMIN_PASSWORD` to a private value.
3. Put the SQLite file on a persistent volume. Either run the app from a directory that keeps `data/`, or set `DATA_DIR` to that volume.
4. `npm install`, `npm run build`, `npm start`. The server listens on port `43123`. Put HTTPS in front of it. In production the admin cookie is marked Secure.
5. Point a domain at the server. Change the password before sharing `/admin`.

Suitable setups include a small VPS, Fly.io or Railway with a volume, or Docker with a mounted volume. Back up `fairplan.sqlite` if the reservations matter.

To add real practice quotes later, edit `src/data/testimonials.ts`. Use a first name and last initial only. The site labels every quote as coming from Dr. Streitz’s former clinical practice, not from this service.
