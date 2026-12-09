import { checkoutOffers, isCheckoutOffer } from "@/lib/checkout";
import type { Order } from "@/lib/orders";

export function OrdersPanel({ orders, failed }: { orders: Order[]; failed: boolean }) {
  return (
    <section className="mt-12 min-w-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl">Orders</h2>
        <a
          href="/api/admin/orders/export"
          className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground"
        >
          Download orders CSV
        </a>
      </div>
      {failed ? (
        <p className="mt-4 text-sm text-muted-foreground">Orders could not be read.</p>
      ) : orders.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No orders yet.</p>
      ) : (
        <div className="mt-4 min-w-0 overflow-x-auto border border-border">
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead className="border-b border-border text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">When</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Offer</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Country</th>
                <th className="px-4 py-3 font-semibold">Notes</th>
                <th className="px-4 py-3 font-semibold">Files</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-border align-top last:border-0">
                  <td className="px-4 py-3 whitespace-nowrap">{formatWhen(order.createdAt)}</td>
                  <td className="px-4 py-3">{order.status}</td>
                  <td className="px-4 py-3">{offerLabel(order.offer)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{money(order.amountCents, order.currency)}</td>
                  <td className="px-4 py-3">{order.name}</td>
                  <td className="px-4 py-3">{order.email}</td>
                  <td className="px-4 py-3">{order.country}</td>
                  <td className="px-4 py-3 max-w-xs">{order.notes || "—"}</td>
                  <td className="px-4 py-3">
                    {order.fileKeys.length === 0 ? (
                      "—"
                    ) : (
                      <ul className="space-y-1">
                        {order.fileKeys.map((key) => (
                          <li key={key}>
                            <a className="underline underline-offset-2" href={`/api/admin/files?key=${encodeURIComponent(key)}`}>
                              {key.split("/").pop()}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function offerLabel(offer: string) {
  if (isCheckoutOffer(offer)) return checkoutOffers[offer].productName;
  return offer;
}

function money(cents: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() || "USD" }).format(
    cents / 100,
  );
}

function formatWhen(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
}
