import type { Metadata } from "next";
import { Credentials } from "@/components/credentials";
import { PracticeReviews } from "@/components/practice-reviews";
import { homeReviews } from "@/data/reviews";
import { ProductShot } from "@/components/product-shot";
import { SampleCase } from "@/components/sample-case";
import { ReviewProof } from "@/components/review-proof";
import { TrackView } from "@/components/track-view";
import { TrackedLink } from "@/components/tracked-link";
import { TrustBar } from "@/components/trust-bar";
import { disclaimer, formatPrice, offerList, turnaroundLine } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const treatment = offerList[1];
  const implants = offerList[0];

  return (
    <main id="content">
      <TrackView page="/" />

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-8 pb-12 md:grid-cols-12 md:gap-10 md:pt-14 md:pb-16">
        <div className="md:col-span-6">
          <div>
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">Independent dental review</p>
            <p className="mt-1.5 text-sm text-foreground">Dr. Dan Streitz, DMD, FAGD, FICOI</p>
          </div>
          <p className="mt-8 max-w-xl font-heading text-[clamp(2rem,8vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance">
            Over 10,000 treatment plans reviewed to date
          </p>
          <p className="mt-2 text-sm text-muted-foreground">across Dr. Streitz&apos;s clinical career</p>
          <h1 className="mt-8 max-w-xl text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance">
            Is your dental treatment plan fair?
          </h1>
          <div className="mt-5 max-w-md border-t border-border">
            <p className="border-b border-border py-3 text-base">
              Full treatment plan review: {formatPrice(treatment.price)}
            </p>
            <p className="border-b border-border py-3 text-base">
              Implant treatment review only: {formatPrice(implants.price)}
            </p>
          </div>
          <figure className="mt-6 max-w-xl border-l-2 border-gold pl-5">
            <blockquote className="font-heading text-2xl leading-snug font-normal tracking-[-0.03em] md:text-[1.7rem]">
              “I have nothing to sell you except my honest opinion on your treatment plan. No upsells, no procedures
              to book, no kickbacks, no bias.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-muted-foreground">Dr. Dan Streitz</figcaption>
          </figure>
          <ReviewProof />
          <div className="mt-6 md:hidden">
            <ProductShot />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/order?offer=plan"
              page="/"
              className="inline-flex h-auto min-h-12 w-full items-center justify-center whitespace-normal bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground sm:w-auto"
            >
              Review my full treatment plan, {formatPrice(treatment.price)}
            </TrackedLink>
            <TrackedLink
              href="/order?offer=implant"
              page="/"
              className="inline-flex h-auto min-h-12 w-full items-center justify-center whitespace-normal border border-foreground px-6 py-3 text-center text-sm font-medium sm:w-auto"
            >
              Review my implant plan only, {formatPrice(implants.price)}
            </TrackedLink>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{turnaroundLine}</p>
        </div>
        <div className="hidden md:col-span-6 md:block">
          <ProductShot />
        </div>
      </section>

      <TrustBar />

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SampleCase preview />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <div className="grid md:grid-cols-2">
          {offerList.map((offer, index) => (
            <TrackedLink
              key={offer.id}
              href={offer.path}
              page="/"
              detail={offer.path}
              className={`group flex h-full flex-col py-12 md:py-16 ${index === 0 ? "border-b border-border md:border-r md:border-b-0 md:pr-14" : "md:pl-14"}`}
            >
              <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-gold uppercase">{offer.scope}</p>
              <h2 className="mt-4 text-3xl font-normal tracking-[-0.03em] md:text-4xl">{offer.name}</h2>
              <p className="mt-8 font-heading text-6xl font-normal tracking-[-0.03em] tabular-nums">
                {formatPrice(offer.price)}
              </p>
              <p className="mt-5 max-w-sm leading-snug text-muted-foreground">{turnaroundLine} No phone call.</p>
              <p className="mt-10 text-sm font-medium tracking-[-0.01em]">Read the offer</p>
            </TrackedLink>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Credentials />
        </div>
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <PracticeReviews reviews={homeReviews} />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">What a review can tell you</p>
            <ul className="mt-6 space-y-3 border-t border-border pt-6">
              <li>What appears necessary, what can wait, and what looks optional.</li>
              <li>What a fair fee looks like for the proposed work.</li>
              <li>Questions and lower-cost alternatives to raise with your own dentist.</li>
            </ul>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>{disclaimer.service}</p>
            <p>{disclaimer.opinion}</p>
            <p>{disclaimer.savings}</p>
            <p>{disclaimer.privacy}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
