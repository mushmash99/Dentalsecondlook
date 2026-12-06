import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PracticeReviews } from "@/components/practice-reviews";
import { SampleReport } from "@/components/sample-report";
import { ReserveForm } from "@/components/reserve-form";
import { MobileReserveBar, ReviewCta } from "@/components/review-cta";
import { TrackView } from "@/components/track-view";
import { Credentials } from "@/components/credentials";
import { TrustBar } from "@/components/trust-bar";
import {
  disclaimer,
  formatPrice,
  founder,
  implantDecision,
  markets,
  offers,
  priceNote,
  turnaround,
  type OfferId,
} from "@/config/site";

export function OfferPage({ offerId }: { offerId: OfferId }) {
  const offer = offers[offerId];
  const price = formatPrice(offer.price);
  const implant = offerId === "implants";

  const reportItems = implant
    ? [
        "A tooth-by-tooth reading of the radiographs, with the teeth numbered on the image.",
        "What in the implant, All-on-4, or full-arch plan appears necessary.",
        "What can reasonably wait.",
        "What looks optional.",
        "What a fair fee looks like for the proposed work, from Dr. Streitz’s clinical experience.",
        "Questions to raise with your own dentist, including lower-cost alternatives when they exist.",
        "Line items that are unclear and worth confirming before you proceed.",
      ]
    : [
        "A tooth-by-tooth reading of the radiographs, with the teeth numbered on the image.",
        "What in the plan appears necessary now.",
        "What can reasonably wait.",
        "What looks optional.",
        "What a fair fee looks like for the proposed work, from Dr. Streitz’s clinical experience.",
        "Questions to raise with your own dentist, including lower-cost alternatives when they exist.",
        "Items that are unclear and worth confirming before you proceed.",
      ];

  const faqs = [
    {
      q: "Is this a second opinion?",
      a: `${disclaimer.service} ${disclaimer.clinical} ${disclaimer.limits}`,
    },
    {
      q: "Do you review plans outside the United States?",
      a: `Yes. ${brandAudience()} The report is educational worldwide. A clinical second opinion is available only to Florida and Illinois residents.`,
    },
    {
      q: "Does a dentist actually review the report?",
      a: "Yes. The report is drafted with technology, then reviewed and signed off by Dr. Streitz before you receive it. He does not hand-write every line. Technology helps prepare a draft. It does not diagnose you, and it does not replace his review.",
    },
    {
      q: "Is there a phone call?",
      a: "No. The review is written and asynchronous. You send the plan, pay the fee, and receive a report.",
    },
    {
      q: "When do I pay, and in what currency?",
      a: `The fee is ${price}. ${priceNote} You pay when a spot is open and you choose to send your plan. This page only reserves a spot. Your own quote can be in any currency.`,
    },
    {
      q: "How fast is the report?",
      a: `Usually ${turnaround} after your plan and payment are received.`,
    },
    {
      q: "What if the quote is fair?",
      a: "Then the report says so. A useful review includes the plans that are sound.",
    },
    {
      q: "Will this lower my bill?",
      a: disclaimer.savings,
    },
    {
      q: "What does the sample report show?",
      a: "The layout of a radiograph review: a panoramic film, Universal or FDI tooth numbers, a note for each tooth, and a short summary. The sample film is a public-domain radiograph. Clinical notes are written for an actual review. They are not filled in on the sample.",
    },
    {
      q: "Will you collect my X-rays now?",
      a: "No. This form does not take photos, X-rays, or health records. We will ask for explicit consent before any health information is collected.",
    },
    {
      q: "Who is this for?",
      a: implant
        ? "People comparing an implant, All-on-4, or full-arch quote, often a plan in the thousands, and sometimes the tens of thousands."
        : "Anyone with a written dental plan: crowns, root canals, deep cleanings, fillings, extractions, and similar care.",
    },
    {
      q: "What do the credentials mean?",
      a: `${founder.fullName} is a ${founder.training} dentist. DMD means Doctor of Dental Medicine. FAGD means ${founder.fellowships[0].expansion}. ${founder.fellowships[0].note} FICOI means ${founder.fellowships[1].expansion}. He also completed a ${founder.dentalXp}. He has ${founder.yearsExperience} years of clinical experience and active dental licenses in Florida and Illinois. He no longer practices clinically.`,
    },
  ];

  return (
    <main id="content">
      <TrackView page={offer.path} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-12 md:grid-cols-12 md:pt-16 md:pb-16">
        <div className="md:col-span-7">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">{offer.name}</p>
          <h1 className="mt-5 max-w-2xl text-[clamp(2.35rem,4.6vw,3.7rem)] leading-[1.05] font-normal tracking-[-0.028em] text-balance">
            {implant
              ? `Before you spend ${implantDecision} on implants, get an independent expert opinion for ${price}.`
              : `Is your dental treatment plan fair? An independent dentist reviews it for ${price}.`}
          </h1>
          <p className="mt-5 text-sm font-medium tracking-[0.01em] text-foreground">
            {founder.name}, DMD
            <span className="text-muted-foreground">
              {" "}
              · FAGD · FICOI · {founder.dentalXp} · {founder.yearsExperience} years
            </span>
          </p>
          <div className="mt-8">
            <ReviewCta page={offer.path} className="h-12 px-7 text-base">
              Get my review
            </ReviewCta>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Written report, usually {turnaround}. {priceNote} This reserves a spot. No payment today.{" "}
            <Link href="/prices" className="text-foreground underline decoration-gold underline-offset-4">
              Dental price guide
            </Link>
          </p>
        </div>
        <figure className="md:col-span-5">
          <img
            src={implant ? "/photos/reviewing-radiograph.jpg" : "/photos/consultation.jpg"}
            alt={
              implant
                ? "A clinician looks at a dental radiograph with someone in a treatment chair. Not a photograph of Dr. Streitz or a FairPlan patient."
                : "A clinician reviews imaging on a monitor in a bright treatment room. Not a photograph of Dr. Streitz or a FairPlan patient."
            }
            className="aspect-[4/5] w-full object-cover object-[center_20%]"
          />
        </figure>
      </section>

      <TrustBar />

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">The decision</p>
            <h2 className="mt-4 text-3xl font-normal tracking-[-0.03em] md:text-4xl">
              {implant ? `${price} against a ${implantDecision} choice.` : `${price} before you agree to the plan.`}
            </h2>
            <p className="mt-4 text-muted-foreground">
              {implant
                ? "The review fee is small beside an implant, All-on-4, or full-arch quote. It does not promise a lower price."
                : "Crowns, root canals, deep cleanings, fillings, extractions, and the rest of a general plan. The review does not promise a lower price."}
            </p>
          </div>
          <ul className="border-t border-border md:col-span-7">
            {(implant
              ? [
                  "A tooth-by-tooth analysis of the radiographs and the plan.",
                  "What looks necessary, and what looks optional.",
                  "A check on whether the fee looks fair.",
                  "Questions to take back to your own dentist.",
                  "Alternatives worth raising, including lower-cost ones when they exist.",
                ]
              : [
                  "What appears necessary now, and what can wait.",
                  "What looks optional.",
                  "A check on whether the fee looks fair.",
                  "Questions to take back to your own dentist.",
                  "Alternatives worth raising, when they exist.",
                ]
            ).map((item) => (
              <li key={item} className="border-b border-border py-4 leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">How it works</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-[-0.04em] md:text-4xl">Send the plan. Pay. Read the report.</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm tracking-[0.14em] text-gold">01</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">Upload the plan</h3>
              <p className="mt-3 text-muted-foreground">
                Send the treatment plan and the quote you were given. No appointment, and no live call.
              </p>
            </li>
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm tracking-[0.14em] text-gold">02</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">Pay {price}</h3>
              <p className="mt-3 text-muted-foreground">
                {priceNote} You pay when a spot is open and you choose to go ahead.
              </p>
            </li>
            <li className="border-t border-border pt-5">
              <p className="font-heading text-sm tracking-[0.14em] text-gold">03</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em]">Get a written report</h3>
              <p className="mt-3 text-muted-foreground">
                Usually {turnaround} after your materials and payment arrive. Technology drafts the report. Dr.
                Streitz reviews it and signs off. He does not hand-write every line.
              </p>
            </li>
          </ol>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Spots are opening soon. The form on this page reserves one. We email you when you can send a plan and pay.
          </p>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">The report</p>
            <h2 className="mt-3 text-3xl md:text-4xl">What you receive</h2>
            <p className="mt-4 text-muted-foreground">
              A plain-language reading of the plan and the fee, for you to use with your own dentist.
            </p>
          </div>
          <div className="md:col-span-8">
            <ol className="divide-y divide-border border-y border-border">
              {reportItems.map((item, index) => (
                <li key={item} className="flex gap-4 px-5 py-4 md:px-6">
                  <span className="font-heading text-lg text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted-foreground">{disclaimer.savings}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SampleReport />
        </div>
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <Credentials emphasis={implant} />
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
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Questions</p>
            <h2 className="mt-3 text-3xl md:text-4xl">Before you reserve</h2>
          </div>
          <div className="md:col-span-8">
            <Accordion className="border-t border-border">
              {faqs.map((item) => (
                <AccordionItem key={item.q} value={item.q} className="border-b border-border">
                  <AccordionTrigger className="py-4 text-left text-base font-semibold hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section id="reserve" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <ReserveForm offerId={offerId} page={offer.path} />
        </div>
      </section>

      <MobileReserveBar page={offer.path} price={price} note={`${priceNote} Within 48 hours.`} />
    </main>
  );
}

function brandAudience() {
  return `FairPlan Dental is for patients in ${markets}.`;
}
