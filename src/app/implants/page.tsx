import type { Metadata } from "next";
import { OfferPage } from "@/components/offer-page";
import { formatPrice, offers, priceNote, turnaround } from "@/config/site";

const offer = offers.implants;

export const metadata: Metadata = {
  title: offer.name,
  description: `${offer.name} for ${formatPrice(offer.price)}. ${priceNote} A dentist-reviewed written report on an implant, All-on-4, or full-arch quote, usually ${turnaround}. Drafted with technology and signed off by Dan Streitz, DMD, FICOI.`,
  alternates: { canonical: offer.path },
};

export default function ImplantsPage() {
  return <OfferPage offerId="implants" />;
}
