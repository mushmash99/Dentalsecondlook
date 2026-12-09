import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { LogoutButton } from "@/app/admin/logout-button";
import { LoginForm } from "@/app/admin/login-form";
import { OrdersPanel } from "@/app/admin/orders-panel";
import { hasAdminSession } from "@/lib/auth";
import { getPageStats, listLeads, storeConfigured, type Lead, type PageStat } from "@/lib/db";
import { listOrders, type Order } from "@/lib/orders";
import { offers, trackedPages, type OfferId } from "@/config/site";

export const metadata: Metadata = {
  title: "Reservations",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main id="content" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <Suspense fallback={<p className="text-muted-foreground">Loading reservations…</p>}>
        <AdminBody />
      </Suspense>
    </main>
  );
}

async function AdminBody() {
  await connection();
  const signedIn = await hasAdminSession();
  if (!signedIn) return <LoginForm />;
  if (!(await storeConfigured())) return <StoreMissing />;

  let stats: PageStat[];
  let leads: Lead[];
  let orders: Order[] = [];
  let ordersFailed = false;
  try {
    stats = await getPageStats(trackedPages);
    leads = await listLeads();
    try {
      orders = await listOrders();
    } catch (error) {
      console.error(error);
      ordersFailed = true;
    }
  } catch (error) {
    console.error(error);
    return <StoreError />;
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Demand test</p>
          <h1 className="mt-2 text-4xl">Reservations</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Page views count a visit. CTA clicks count each press of “Get my review” and each home-page offer card.
            Reservations count completed forms. They are stored in Cloudflare D1.
          </p>
        </div>
        <div className="flex gap-2">
          <a
            href="/api/admin/export"
            className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            Download CSV
          </a>
          <LogoutButton />
        </div>
      </div>

      <OrdersPanel orders={orders} failed={ordersFailed} />

      <div className="mt-8 overflow-x-auto border border-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Page views, CTA clicks, and reservations</caption>
          <thead className="border-b border-border text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">Page</th>
              <th className="px-4 py-3 font-semibold">Views</th>
              <th className="px-4 py-3 font-semibold">CTA clicks</th>
              <th className="px-4 py-3 font-semibold">Reservations</th>
              <th className="px-4 py-3 font-semibold">Clicks per view</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((stat) => (
              <tr key={stat.page} className="border-b border-border last:border-0">
                <th className="px-4 py-3 font-medium" scope="row">
                  {pageLabel(stat.page)}
                  <span className="mt-0.5 block font-normal text-muted-foreground">{stat.page}</span>
                </th>
                <td className="px-4 py-3 tabular-nums">{stat.views}</td>
                <td className="px-4 py-3 tabular-nums">{stat.ctaClicks}</td>
                <td className="px-4 py-3 tabular-nums">{stat.reservations}</td>
                <td className="px-4 py-3 tabular-nums">{rate(stat)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 text-2xl">People who reserved</h2>
      {leads.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No reservations yet. They will show up here and in the CSV.</p>
      ) : (
        <div className="mt-4 overflow-x-auto border border-border">
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead className="border-b border-border text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">When</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Country</th>
                <th className="px-4 py-3 font-semibold">Region</th>
                <th className="px-4 py-3 font-semibold">Review</th>
                <th className="px-4 py-3 font-semibold">Quote</th>
                <th className="px-4 py-3 font-semibold">Note</th>
                <th className="px-4 py-3 font-semibold">Page</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <LeadRow key={lead.id} lead={lead} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StoreMissing() {
  return (
    <div className="max-w-xl border-t border-border pt-8">
      <h1 className="text-3xl">Reservations</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        No database is connected, so reservations and page counts are not being saved. The Worker needs the D1
        binding named DB from wrangler.jsonc. The site itself still loads. The form tells visitors it cannot save a
        reservation until the database is connected.
      </p>
    </div>
  );
}

function StoreError() {
  return (
    <div className="max-w-xl border-t border-border pt-8">
      <h1 className="text-3xl">Reservations</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        The database is configured, but this page could not read it. Apply the SQL migrations in migrations/ to the
        dentalsecondlook-waitlist D1 database, then reload.
      </p>
    </div>
  );
}

function LeadRow({ lead }: { lead: Lead }) {
  const when = new Date(lead.createdAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  return (
    <tr className="border-b border-border align-top last:border-0">
      <td className="px-4 py-3 whitespace-nowrap">{when}</td>
      <td className="px-4 py-3">{lead.name}</td>
      <td className="px-4 py-3">{lead.email}</td>
      <td className="px-4 py-3">{lead.country}</td>
      <td className="px-4 py-3">{lead.region || "—"}</td>
      <td className="px-4 py-3">{offerLabel(lead.offer)}</td>
      <td className="px-4 py-3 whitespace-nowrap">{lead.quoteAmount}</td>
      <td className="px-4 py-3 max-w-xs">{lead.note || "—"}</td>
      <td className="px-4 py-3 whitespace-nowrap">{lead.page}</td>
    </tr>
  );
}

function pageLabel(page: string) {
  if (page === offers.implants.path) return offers.implants.name;
  if (page === offers["treatment-plan"].path) return offers["treatment-plan"].name;
  if (page === "/") return "Home";
  return page;
}

function offerLabel(id: string) {
  if (id in offers) return offers[id as OfferId].name;
  return id;
}

function rate(stat: PageStat) {
  if (stat.views === 0) return "—";
  return `${Math.round((stat.ctaClicks / stat.views) * 100)}%`;
}
