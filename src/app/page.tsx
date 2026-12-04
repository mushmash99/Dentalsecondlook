import { PracticeReviews } from "@/components/practice-reviews";
import { TrackView } from "@/components/track-view";
import { TrackedLink } from "@/components/tracked-link";
import { disclaimer, formatPrice, founder, markets, offerList, priceNote, turnaround } from "@/config/site";

export default function HomePage() {
  return (
    <main id="content">
      <TrackView page="/" />

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
          {founder.training} · FAGD · FICOI
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] text-balance md:text-6xl">
          A dentist-reviewed reading of the plan, before you say yes.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          {founder.fullName} is a {founder.training} dentist with two fellowships and no clinical practice of his own.
          He has nothing to sell you in the chair. The report is drafted with technology, then he reviews it and signs
          off, {turnaround}.
        </p>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          For patients in {markets}. {priceNote} A small fee next to a much larger decision.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-16 md:grid-cols-2 md:pb-20">
        {offerList.map((offer) => (
          <TrackedLink
            key={offer.id}
            href={offer.path}
            page="/"
            detail={offer.path}
            className="group flex h-full flex-col rounded-xl border border-border bg-card p-7 transition-colors hover:border-primary md:p-9"
          >
            <p className="text-sm font-semibold text-primary">{offer.scope}</p>
            <h2 className="mt-3 text-3xl">{offer.name}</h2>
            <p className="mt-5 font-heading text-5xl tabular-nums">{formatPrice(offer.price)}</p>
            <p className="mt-2 text-sm text-muted-foreground">{priceNote}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Dentist-reviewed written report, usually {turnaround}. No phone call.
            </p>
            <p className="mt-8 font-semibold text-primary">Read the offer</p>
          </TrackedLink>
        ))}
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">How it works</p>
          <h2 className="mt-3 max-w-2xl text-3xl md:text-4xl">Asynchronous, on purpose.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            <li>
              <p className="font-heading text-3xl text-primary">01</p>
              <h3 className="mt-2 text-2xl">Upload the plan</h3>
              <p className="mt-3 text-muted-foreground">The treatment plan and the quote you were given.</p>
            </li>
            <li>
              <p className="font-heading text-3xl text-primary">02</p>
              <h3 className="mt-2 text-2xl">Pay the fee</h3>
              <p className="mt-3 text-muted-foreground">
                {formatPrice(offerList[1].price)} or {formatPrice(offerList[0].price)}, in US dollars, once a spot is
                open.
              </p>
            </li>
            <li>
              <p className="font-heading text-3xl text-primary">03</p>
              <h3 className="mt-2 text-2xl">Read the report</h3>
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

      <section className="border-t border-border bg-card/40">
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
