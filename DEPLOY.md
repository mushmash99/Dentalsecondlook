# Put Dental Second Look on Cloudflare

Dr. Dan Streitz hosts this site on his own Cloudflare account. The code lives in the GitHub repository he owns. Cloudflare builds that repository and runs the site on Workers. Reservations, page views, and CTA clicks are saved in the Cloudflare D1 database `dentalsecondlook-waitlist`.

You do not need to change any code to go live. The worker name in `wrangler.jsonc` is `dental-second-look`. When Cloudflare asks you to name the project, use that same name. If the names differ, the deploy fails.

The public address in the site’s code is already `https://dentalsecondlook.com`. That setting is `brand.url` in `src/config/site.ts`.

The D1 database is already created. Its binding is in `wrangler.jsonc`:

| Setting | Value |
| --- | --- |
| Binding | `DB` |
| Database name | `dentalsecondlook-waitlist` |
| Database id | `eee316b3-9d61-4c5e-80dd-7b36116d8e65` |
| Migrations | `migrations/` |

## 1. Put the code on GitHub

Push this project to the GitHub repository, on the `main` branch. Cloudflare will read `main`.

## 2. Connect the repository in Cloudflare

1. Sign in at [https://dash.cloudflare.com](https://dash.cloudflare.com).
2. In the left menu, open **Workers & Pages** (it may be labeled **Compute** → **Workers & Pages**).
3. Choose **Create**.
4. Choose **Import a repository** (or **Connect to Git**). Pick **GitHub**.
5. If Cloudflare asks permission, allow it to see this repository. You can limit it to this one repo.
6. Select the repository, and set the production branch to `main`.
7. When it asks for build settings, enter these and leave the rest alone:

| Setting | What to type |
| --- | --- |
| Project name | `dental-second-look` |
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy -- --keep-vars` |

The `--keep-vars` part matters. It tells later deploys not to erase the secret you add in the next steps.

8. Save and let the first deploy run. The site will come up on an address that ends in `workers.dev`. The pages work before the tables exist. Saving a reservation fails until step 3. That is expected.

The D1 binding is part of `wrangler.jsonc`, so the deploy attaches `dentalsecondlook-waitlist` to the Worker.

If the build says the Node.js version is too old, open the Worker’s **Settings → Builds**, add a build variable named `NODE_VERSION` with the value `22`, and retry the build.

## 3. Apply the database tables

The SQL files in `migrations/` create the `leads` table (waitlist reservations) and the `events` table (page views and CTA clicks).

From this project, signed in to the Cloudflare account that owns the database:

```bash
npx wrangler login
npx wrangler d1 migrations apply dentalsecondlook-waitlist --remote
```

Wrangler asks you to confirm. After it finishes, the live form can save a reservation.

You can also paste the same SQL into the D1 console for `dentalsecondlook-waitlist`. Use the statements in `migrations/0001_init.sql`. Do not put any password in that console.

## 4. Add the admin password

This is a runtime secret. It is for the live site, not for the build log.

1. In the Cloudflare dashboard, open the **dental-second-look** Worker.
2. Go to **Settings → Variables and Secrets**.
3. Choose **Add**, then choose the type **Secret**.
4. Name: `ADMIN_PASSWORD`. Value: a password you will remember, at least 8 characters. This is the password for the private page at `/admin`. Save.

`ADMIN_PASSWORD` is the only secret.

Secrets apply to the Worker that is already running. Open the `workers.dev` address, submit the reservation form with a test name, and confirm it says you are on the list.

Then open `https://your-worker.workers.dev/admin`, sign in with `ADMIN_PASSWORD`, and confirm the test reservation is listed. **Download CSV** saves a file named `dental-second-look-reservations.csv`.

If the form says the database is not connected, the Worker was deployed without the `DB` binding. Check that `wrangler.jsonc` still lists `dentalsecondlook-waitlist` and redeploy. If the form says it could not save the reservation, the tables are missing: run the migration command in step 3 again.

## 5. Attach dentalsecondlook.com

Buy `dentalsecondlook.com` in this same Cloudflare account (or move the domain into it) before this step. Cloudflare can then write the DNS record for you.

1. Open the **dental-second-look** Worker.
2. Go to **Settings → Domains & Routes** (it may be labeled **Domains**).
3. Choose **Add**, then **Custom domain**.
4. Type `dentalsecondlook.com` and confirm.
5. Wait until the certificate shows as active. This can take a few minutes.
6. Visit `https://dentalsecondlook.com`. You should see the same site as the `workers.dev` address.

If you also want `www.dentalsecondlook.com`, add that as a second custom domain the same way.

## What the secret is

| Name | Required | What it is |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Yes, before anyone can open `/admin` | A password of at least 8 characters. It is not stored in the repository. |
| `STRIPE_SECRET_KEY` | Yes, before checkout can open | The Stripe secret key. It is not stored in the repository. |
| `STRIPE_WEBHOOK_SECRET` | Yes, before paid orders update from Stripe | The signing secret for the webhook at `/api/stripe/webhook`. |

Uploaded files use the R2 binding `FILES` on the bucket `dental-second-look-uploads`. Orders are rows in the D1 binding `DB`. Apply `migrations/0002_orders.sql` with the other migrations. The order code also creates that table if it is missing.

## Check it on your own computer

Local development uses Wrangler’s local D1, in `.wrangler/`. That directory is gitignored. It is not the remote database.

```bash
cp .env.example .env.local
npx wrangler d1 migrations apply dentalsecondlook-waitlist --local
npm install
npm run dev
```

Put a password of at least 8 characters in `ADMIN_PASSWORD` inside `.env.local`. Then open http://127.0.0.1:43123.

To preview the Workers build instead, put the same password in `.dev.vars` (Wrangler does not read `.env.local` for that preview) and run:

```bash
npm run preview
```

Without `ADMIN_PASSWORD`, the pages still open and `/admin` will not sign you in. Without the local migration, the form cannot save a reservation.
