import type { Metadata } from "next";
import { OfferPage } from "@/components/offer-page";
import { formatPrice, offers, priceNote, turnaroundLine } from "@/config/site";

const offer = offers.implants;

export const metadata: Metadata = {
  title: offer.name,
  description: `${offer.name} for ${formatPrice(offer.price)}. ${priceNote} ${turnaroundLine} Reviewed and written by Dr. Dan Streitz, DMD, FICOI.`,
  alternates: { canonical: offer.path },
};

export default function ImplantsPage() {
  return <OfferPage offerId="implants" />;
}
