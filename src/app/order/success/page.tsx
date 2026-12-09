import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { disclaimer } from "@/config/site";
import { markOrderPaid } from "@/lib/orders";
import { retrieveCheckoutSession } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Payment received",
  robots: { index: false, follow: false },
};

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const sessionId = params.session_id ?? "";
  let email = "";
  let paid = false;

  if (sessionId) {
    try {
      const session = await retrieveCheckoutSession(sessionId);
      if (session && session.payment_status === "paid") {
        paid = true;
        email = session.customer_details?.email || session.customer_email || "";
        const orderId = session.metadata?.orderId || session.client_reference_id || "";
        if (orderId) await markOrderPaid(orderId, session.id);
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <main id="content" className="mx-auto max-w-2xl px-5 py-16 md:py-24">
      <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">Checkout</p>
      {paid ? (
        <>
          <h1 className="mt-3 text-4xl font-normal tracking-[-0.03em]">Payment received</h1>
          <p className="mt-4 leading-relaxed">
            {email
              ? `Payment received. Dr. Dan Streitz will email your written review within 48 hours to ${email}`
              : "Payment received. Dr. Dan Streitz will email your written review within 48 hours."}
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-3 text-4xl font-normal tracking-[-0.03em]">Payment not confirmed</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We could not confirm this payment yet. If you completed checkout, the receipt from Stripe is your record.
          </p>
        </>
      )}
      <p className="mt-6 border border-border bg-white p-4 text-sm leading-relaxed">{disclaimer.opinion}</p>
      <p className="mt-8">
        <Link href="/" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
          Back to the site
        </Link>
      </p>
    </main>
  );
}
