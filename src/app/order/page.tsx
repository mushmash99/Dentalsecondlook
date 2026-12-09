import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { OrderForm } from "@/app/order/order-form";
import { checkoutReady, isCheckoutOffer } from "@/lib/checkout";

export const metadata: Metadata = {
  title: "Order a review",
  robots: { index: false, follow: false },
};

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ offer?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const initialOffer = params.offer && isCheckoutOffer(params.offer) ? params.offer : "";

  return (
    <main id="content" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">Written review</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-normal tracking-[-0.03em] md:text-5xl">Send your plan</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        Upload the treatment plan or quote and any images, then pay. Dr. Dan Streitz reviews and writes the report.{" "}
        <Link href="/sample" className="text-foreground underline decoration-gold underline-offset-4">
          Read a sample report
        </Link>
        .
      </p>
      <div className="mt-10 grid min-w-0 items-start gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <OrderForm checkoutReady={checkoutReady()} initialOffer={initialOffer} />
        </div>
        <aside className="min-w-0 border border-border bg-white p-5 lg:col-span-5">
          <h2 className="text-xl">What to have ready</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>Your written treatment plan or quote with fees.</li>
            <li>
              Any X-rays or scans. Ask your dentist&apos;s office to email them, which they&apos;re required to provide.
            </li>
            <li>Photos of the area if you have them.</li>
            <li>Your questions.</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
