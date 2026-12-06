import { Credentials } from "@/components/credentials";
import { PracticeReviews } from "@/components/practice-reviews";
import { TrackView } from "@/components/track-view";
import { TrackedLink } from "@/components/tracked-link";
import { TrustBar } from "@/components/trust-bar";
import { disclaimer, formatPrice, founder, markets, offerList, priceNote, turnaround } from "@/config/site";

export default function HomePage() {
  const treatment = offerList[1];
  const implants = offerList[0];

  return (
    <main id="content">
      <TrackView page="/" />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-14 md:grid-cols-12 md:pt-20 md:pb-20">
        <div className="md:col-span-7">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">Independent dental review</p>
          <h1 className="mt-5 max-w-xl text-[clamp(2.7rem,5.6vw,4.6rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance">
            Is your dental treatment plan fair?
          </h1>
          <p className="mt-6 max-w-lg text-xl leading-snug">
            An independent dentist reviews it for {formatPrice(treatment.price)}. An implant quote, for{" "}
            {formatPrice(implants.price)}.
          </p>
          <p className="mt-4 max-w-lg text-muted-foreground">
            {founder.fullName} no longer practices clinically, so he has nothing to sell you in the chair. Written
            report, usually {turnaround}. {priceNote}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={treatment.path}
              page="/"
              detail={treatment.path}
              className="inline-flex h-12 items-center justify-center bg-primary px-6 text-sm font-medium text-primary-foreground"
            >
              Review a treatment plan
            </TrackedLink>
            <TrackedLink
              href={implants.path}
              page="/"
              detail={implants.path}
              className="inline-flex h-12 items-center justify-center border border-foreground px-6 text-sm font-medium"
            >
              Review an implant quote
            </TrackedLink>
          </div>
        </div>
        <figure className="md:col-span-5">
          <img
            src="/photos/clinic-interior.jpg"
            alt="A bright, empty modern treatment room. Not Dr. Streitz’s office, and not a FairPlan patient."
            className="aspect-[4/3] w-full object-cover md:aspect-[4/5]"
          />
        </figure>
      </section>

      <TrustBar />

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
              <p className="mt-2 text-sm text-muted-foreground">{priceNote}</p>
              <p className="mt-5 max-w-sm leading-snug text-muted-foreground">
                Dentist-reviewed written report, usually {turnaround}. No phone call.
              </p>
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

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">How it works</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-normal tracking-[-0.03em] md:text-4xl">
            Asynchronous, on purpose.
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm tracking-[0.14em] text-gold">01</p>
              <h3 className="mt-3 text-2xl font-normal tracking-[-0.03em]">Upload the plan</h3>
              <p className="mt-3 text-muted-foreground">The treatment plan and the quote you were given.</p>
            </li>
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm tracking-[0.14em] text-gold">02</p>
              <h3 className="mt-3 text-2xl font-normal tracking-[-0.03em]">Pay the fee</h3>
              <p className="mt-3 text-muted-foreground">
                {formatPrice(treatment.price)} or {formatPrice(implants.price)}, in US dollars, once a spot is open.
              </p>
            </li>
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm tracking-[0.14em] text-gold">03</p>
              <h3 className="mt-3 text-2xl font-normal tracking-[-0.03em]">Read the report</h3>
              <p className="mt-3 text-muted-foreground">
                Drafted with technology, reviewed and signed off by Dr. Streitz, usually {turnaround}.
              </p>
            </li>
          </ol>
          <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
            You can reserve a spot now. Reviews open soon. He does not hand-write every line. For patients in {markets}.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">From his clinical practice</p>
          <div className="mt-3">
            <PracticeReviews />
          </div>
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
            <p>{disclaimer.clinical}</p>
            <p>{disclaimer.savings}</p>
            <p>{disclaimer.privacy}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
