import type { Metadata } from "next";
import { brand, privacySummary } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${brand.name} collects on the reservation form, and when health information would require explicit consent.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="content" className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Privacy note</p>
      <h1 className="mt-4 text-4xl md:text-5xl">What this form collects</h1>
      <div className="mt-8 space-y-4 leading-relaxed">
        <p>{privacySummary}</p>
        <p>
          The reservation form asks for your name, email, country, an optional state or region, which review you want,
          an approximate quote amount, and an optional short note. That is so we can email you when a review spot
          opens, and so we can see which offer people want.
        </p>
        <p>
          We will ask for your explicit consent before collecting any health information. Photos, X-rays, and clinical
          records are not part of this form. Please don’t put symptoms or treatment details in the note.
        </p>
        <p>
          We count page views and clicks on “Get my review” for the home page and the two offers. We use those counts
          to compare the offers. We do not sell your information.
        </p>
        <p>
          Reservations are stored in the database connected to this site. The founder can view them and export a
          spreadsheet. This note describes the demand test. It is not a complete privacy policy for every country.
        </p>
        <p>
          If we email you, you can reply and ask us to delete your reservation. We will also ask before any later step
          that involves health information.
        </p>
      </div>
    </main>
  );
}
