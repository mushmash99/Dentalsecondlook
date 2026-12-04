import { PracticeReviews } from "@/components/practice-reviews";
import { TrackView } from "@/components/track-view";
import { TrackedLink } from "@/components/tracked-link";
import { disclaimer, formatPrice, founder, markets, offerList, priceNote, turnaround } from "@/config/site";

export default function HomePage() {
  return (
    <main id="content">
      <TrackView page="/" />

      <section className="mx-auto max-w-6xl px-5 pt-16 pb-14 md:pt-24 md:pb-20">
        <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-primary uppercase">
          {founder.training} · FAGD · FICOI
        </p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.8rem,6.4vw,5rem)] leading-[0.94] font-medium tracking-[-0.048em] text-balance">
          A dentist-reviewed reading of the plan, before you say yes.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-snug">
          {founder.fullName} is a {founder.training} dentist with two fellowships and no clinical practice of his own.
          He has nothing to sell you in the chair. The report is drafted with technology, then he reviews it and signs
          off, {turnaround}.
        </p>
        <p className="mt-4 max-w-xl text-muted-foreground">
          For patients in {markets}. {priceNote} A small fee next to a much larger decision.
        </p>
      </section>

      <section className="mx-auto max-w-6xl border-t border-border px-5">
        <div className="grid md:grid-cols-2">
          {offerList.map((offer, index) => (
            <TrackedLink
              key={offer.id}
              href={offer.path}
              page="/"
              detail={offer.path}
              className={`group flex h-full flex-col py-12 md:py-16 ${index === 0 ? "md:pr-14 md:border-r md:border-border" : "border-t border-border md:border-t-0 md:pl-14"}`}
            >
              <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">{offer.scope}</p>
              <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em] md:text-4xl">{offer.name}</h2>
              <p className="mt-8 font-heading text-6xl font-medium tracking-[-0.05em] tabular-nums">{formatPrice(offer.price)}</p>
              <p className="mt-2 text-sm text-muted-foreground">{priceNote}</p>
              <p className="mt-5 max-w-sm leading-snug text-muted-foreground">
                Dentist-reviewed written report, usually {turnaround}. No phone call.
              </p>
              <p className="mt-10 text-sm font-semibold tracking-[-0.01em] text-primary">Read the offer</p>
            </TrackedLink>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-primary uppercase">How it works</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-[-0.04em] md:text-4xl">Asynchronous, on purpose.</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm font-medium tracking-[0.14em] text-primary">01</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">Upload the plan</h3>
              <p className="mt-3 text-muted-foreground">The treatment plan and the quote you were given.</p>
            </li>
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm font-medium tracking-[0.14em] text-primary">02</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">Pay the fee</h3>
              <p className="mt-3 text-muted-foreground">
                {formatPrice(offerList[1].price)} or {formatPrice(offerList[0].price)}, in US dollars, once a spot is
                open.
              </p>
            </li>
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm font-medium tracking-[0.14em] text-primary">03</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">Read the report</h3>
              <p className="mt-3 text-muted-foreground">
                Drafted with technology, reviewed and signed off by Dr. Streitz, usually {turnaround}.
              </p>
            </li>
          </ol>
          <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
            You can reserve a spot now. Reviews open soon. He does not hand-write every line.
          </p>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">From his clinical practice</p>
          <div className="mt-3">
            <PracticeReviews />
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">What a review can tell you</p>
            <ul className="mt-6 space-y-3">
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
