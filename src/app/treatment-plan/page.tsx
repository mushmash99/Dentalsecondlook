import type { Metadata } from "next";
import { OfferPage } from "@/components/offer-page";
import { formatPrice, offers, priceNote, turnaround } from "@/config/site";

const offer = offers["treatment-plan"];

export const metadata: Metadata = {
  title: offer.name,
  description: `${offer.name} for ${formatPrice(offer.price)}. ${priceNote} A dentist-reviewed written report on a dental treatment plan, usually ${turnaround}. Drafted with technology and signed off by Dan Streitz, DMD, FAGD.`,
  alternates: { canonical: offer.path },
};

export default function TreatmentPlanPage() {
  return <OfferPage offerId="treatment-plan" />;
}
