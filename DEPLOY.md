# Put Dental Second Look on Cloudflare

Dan hosts this site on his own Cloudflare account. The code lives in a private GitHub repository he owns. Cloudflare builds that repository and runs the site on Workers. Reservations are saved in a free Neon database, not on the server’s disk.

You do not need to change any code to go live. The worker name in `wrangler.jsonc` is `dental-second-look`. When Cloudflare asks you to name the project, use that same name. If the names differ, the deploy fails.

The public address in the site’s code is already `https://dentalsecondlook.com`. That setting is `brand.url` in `src/config/site.ts`.

## 1. Put the code on GitHub

Create a new private repository on GitHub, in the account that will own the site. Push this project to that repository, on the `main` branch. Cloudflare will read `main`.

## 2. Connect the repository in Cloudflare

1. Sign in at [https://dash.cloudflare.com](https://dash.cloudflare.com).
2. In the left menu, open **Workers & Pages** (it may be labeled **Compute** → **Workers & Pages**).
3. Choose **Create**.
4. Choose **Import a repository** (or **Connect to Git**). Pick **GitHub**.
5. If Cloudflare asks permission, allow it to see the private repository. You can limit it to this one repo.
6. Select the repository, and set the production branch to `main`.
7. When it asks for build settings, enter these and leave the rest alone:

| Setting | What to type |
| --- | --- |
| Project name | `dental-second-look` |
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy -- --keep-vars` |

The `--keep-vars` part matters. It tells later deploys not to erase the secrets you add in the next steps.

8. Save and let the first deploy run. The site will come up on an address that ends in `workers.dev`. The pages work before the database exists. The reservation form will say it cannot save yet. That is expected until step 4.

If the build says the Node.js version is too old, open the Worker’s **Settings → Builds**, add a build variable named `NODE_VERSION` with the value `22`, and retry the build.

## 3. Create the free database

1. Open [https://neon.tech](https://neon.tech) and create a free account.
2. Create a project. The name can be `dental-second-look`. Any region is fine.
3. On the project page, open **Connect** or **Connection details**.
4. Choose the **pooled** connection. The host name in that string contains the word `pooler`. Copy the whole string. It starts with `postgresql://`.
5. Leave this tab open. You will paste the string into Cloudflare in the next step. Do not put it in the GitHub repository, and do not email it.

## 4. Add the two secrets

These are runtime secrets. They are for the live site, not for the build log.

1. In the Cloudflare dashboard, open the **dental-second-look** Worker.
2. Go to **Settings → Variables and Secrets**.
3. Choose **Add**, then choose the type **Secret**.
4. Name: `DATABASE_URL`. Value: the Neon string you copied. Save.
5. Add a second secret. Name: `ADMIN_PASSWORD`. Value: a password you will remember, at least 8 characters. This is the password for the private page at `/admin`. Save.

You do not need a `POSTGRES_URL` secret. The site uses that name only if `DATABASE_URL` is empty.

Secrets apply to the Worker that is already running. Open the `workers.dev` address, submit the reservation form with a test name, and confirm it says you are on the list instead of saying the database is not connected.

Then open `https://your-worker.workers.dev/admin`, sign in with `ADMIN_PASSWORD`, and confirm the test reservation is listed. **Download CSV** saves a file named `dental-second-look-reservations.csv`.

If the form still says the database is not connected, check that the secret name is exactly `DATABASE_URL`, that you pasted the pooled Neon string, and that you saved it on this Worker (not only as a build variable).

## 5. Attach dentalsecondlook.com

Buy `dentalsecondlook.com` in this same Cloudflare account (or move the domain into it) before this step. Cloudflare can then write the DNS record for you.

1. Open the **dental-second-look** Worker.
2. Go to **Settings → Domains & Routes** (it may be labeled **Domains**).
3. Choose **Add**, then **Custom domain**.
4. Type `dentalsecondlook.com` and confirm.
5. Wait until the certificate shows as active. This can take a few minutes.
6. Visit `https://dentalsecondlook.com`. You should see the same site as the `workers.dev` address.

If you also want `www.dentalsecondlook.com`, add that as a second custom domain the same way.

## What the secrets are

| Name | Required | What it is |
| --- | --- | --- |
| `DATABASE_URL` | Yes, before a reservation can be saved | The pooled Neon connection string. |
| `ADMIN_PASSWORD` | Yes, before anyone can open `/admin` | A password of at least 8 characters. It is not stored in the repository. |

## Check it on your own computer

```bash
cp .env.example .env.local
```

Put the Neon string in `DATABASE_URL` and a password in `ADMIN_PASSWORD`. Then:

```bash
npm install
npm run dev
```

Open http://127.0.0.1:43123. Without those two values the pages still open, `/admin` will not sign you in, and the form explains that reservations are not being saved.
