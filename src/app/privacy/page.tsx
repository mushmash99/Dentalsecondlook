import type { Metadata } from "next";
import { brand, privacySummary } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${brand.name} collects on the order page, including files you upload after consent.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="content" className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Privacy note</p>
      <h1 className="mt-4 text-4xl md:text-5xl">What the order page collects</h1>
      <div className="mt-8 space-y-4 leading-relaxed">
        <p>{privacySummary}</p>
        <p>
          The order page asks for your name, email, country, which review you want, an optional quote total, notes, and
          the files you choose to upload. Payment is handled by Stripe. We email the written review to the address you
          give.
        </p>
        <p>
          Health information is collected only after you check the consent box. That can include a treatment plan,
          quote, X-rays, scans, or photos. You can reply to the review email and ask us to delete the order and files.
        </p>
        <p>
          We count page views and clicks on the review buttons for the home page and the two offers. We use those counts
          to compare the offers. We do not sell your information.
        </p>
        <p>
          Orders are stored in the database connected to this site. Uploaded files are stored separately. The founder
          can view orders and download the files. This note is not a complete privacy policy for every country.
        </p>
      </div>
    </main>
  );
}
