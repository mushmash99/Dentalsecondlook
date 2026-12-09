# Dental Second Look

A small site for an asynchronous, dentist-reviewed treatment-plan service. Visitors compare two offers, upload a plan, and pay for a written review.

The brand name, the canonical URL (`https://dentalsecondlook.com`), and both prices live in [`src/config/site.ts`](src/config/site.ts). Change `brand.url` when the domain is connected. Google review cards live in [`src/data/reviews.ts`](src/data/reviews.ts).

Type is self-hosted in `src/fonts`: Newsreader for headings and Instrument Sans for text, both under the SIL Open Font License (`src/fonts/OFL.txt`).

The sample radiograph report on both offer pages is [`src/data/sample-report.ts`](src/data/sample-report.ts). Tooth findings, the summary, and marker positions are edited there. To use a different X-ray, put the file in `public/radiographs/`, point `radiograph.src` at it, replace the credit, and move the marker coordinates. Leave clinical fields blank until they are real.

## Offers

| Page | Offer | Fee |
| --- | --- | --- |
| `/implants` | Implant Quote Review | $39 |
| `/treatment-plan` | Treatment Plan Review | $19 |

Prices are in USD. The report is educational worldwide. A clinical second opinion is available only to Florida and Illinois residents.

## Run locally

Requires Node.js 20.9 or newer.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123).

Pages render with no environment variables. To save reservations, apply the local D1 migrations and set `ADMIN_PASSWORD` in `.env.local`. See [DEPLOY.md](DEPLOY.md).

## Reservations and stats

- Sign in at [http://127.0.0.1:43123/admin](http://127.0.0.1:43123/admin) with `ADMIN_PASSWORD`.
- The page shows page views, “Get my review” clicks, and completed reservations for `/`, `/implants`, and `/treatment-plan`.
- **Download CSV** exports every reservation.

A page view is recorded when someone opens the home page or either offer. A CTA click is recorded when they press “Get my review” or choose an offer on the home page. Reservations are the form submissions. Both are stored in Cloudflare D1, not in a file on the server.

## Deploy

The site is hosted on Cloudflare Workers. Connect the GitHub repository in the Cloudflare dashboard. The exact clicks, the build command, and the admin password are in [DEPLOY.md](DEPLOY.md).

Google review cards live in [`src/data/reviews.ts`](src/data/reviews.ts). The words are the patients’ own, including typos.
