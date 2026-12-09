import type { Metadata } from "next";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EmphasizedPrice } from "@/components/emphasized-price";
import { formatPrice, offers } from "@/config/site";
import {
  fairHealthUrl,
  itemHasPrices,
  priceEstimateLabel,
  priceGuideFaqs,
  priceGuideGroups,
  priceIsWritten,
  type PriceGuideItem,
} from "@/data/price-guide";

export const metadata: Metadata = {
  title: "Dental price guide",
  description:
    "Plain-English notes on common and high-cost dental procedures, from a single implant to a crown, root canal, or denture. Fee ranges are Dr. Dan Streitz’s to add. Prices vary by region and country.",
  alternates: { canonical: "/prices" },
};

const priceFields = [
  ["low", "Low"],
  ["typical", "Typical"],
  ["high", "High"],
] as const;

export default function PriceGuidePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: priceGuideFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <header className="mx-auto max-w-6xl px-5 pt-16 pb-12 md:pt-24 md:pb-16">
        <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-primary uppercase">Price guide</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[0.94] font-medium tracking-[-0.046em] text-balance">
          What a dental fee is made of.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-snug">
          Eighteen common and high-cost procedures, in plain English. Each one will carry a low, typical, and high
          figure in US dollars once Dr. Dan Streitz adds it. Nothing on this page is a guessed number.
        </p>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Fees vary widely by city, country, clinician, and what else the tooth needs. For a U.S. ZIP-code lookup of
          charged amounts, use{" "}
          <a
            href={fairHealthUrl}
            className="font-medium text-foreground underline decoration-primary underline-offset-4"
            rel="noopener noreferrer"
            target="_blank"
          >
            FAIR Health Consumer
          </a>
          . This guide does not copy their data.
        </p>
      </header>

      {priceGuideGroups.map((group) => (
        <section key={group.id} className="border-t border-border" aria-labelledby={`group-${group.id}`}>
          <div className="mx-auto max-w-6xl px-5 py-14 md:py-16">
            <h2
              id={`group-${group.id}`}
              className="text-3xl font-medium tracking-[-0.04em] md:text-4xl"
            >
              {group.title}
            </h2>
            <div className="mt-10 border-t border-border">
              {group.items.map((item) => (
                <PriceEntry key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-primary uppercase">Questions</p>
            <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em]">About these fees</h2>
          </div>
          <div className="md:col-span-8">
            <Accordion className="border-t border-border">
              {priceGuideFaqs.map((item) => (
                <AccordionItem key={item.question} value={item.question} className="border-b border-border">
                  <AccordionTrigger className="py-4 text-left text-base font-semibold hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </main>
  );
}

function PriceEntry({ item }: { item: PriceGuideItem }) {
  const offer = offers[item.review];
  const filled = (
    [
      ["low", item.prices.low],
      ["typical", item.prices.typical],
      ["high", item.prices.high],
    ] as const
  ).filter(([, value]) => priceIsWritten(value));

  return (
    <article className="grid gap-6 border-b border-border py-8 md:grid-cols-12 md:gap-10 md:py-10">
      <div className="md:col-span-7">
        <h3 className="text-2xl font-medium tracking-[-0.035em]">{item.name}</h3>
        {item.cdt ? (
          <p className="mt-2 text-[0.72rem] font-semibold tracking-[0.14em] text-primary uppercase">CDT {item.cdt}</p>
        ) : null}
        <p className="mt-4 max-w-xl leading-snug">{item.description}</p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">What drives the price. </span>
          {item.priceDrivers}
        </p>
      </div>
      <div className="md:col-span-5 md:border-l md:border-border md:pl-10">
        <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-primary uppercase">{priceEstimateLabel}</p>
        {itemHasPrices(item) ? (
          <dl className="mt-4 grid grid-cols-3 gap-4">
            {priceFields.map(([key, label]) =>
              priceIsWritten(item.prices[key]) ? (
                <div key={key}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-1 font-heading text-2xl font-medium tracking-[-0.04em] tabular-nums">
                    {item.prices[key]}
                  </dd>
                </div>
              ) : null,
            )}
          </dl>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Not published yet.</p>
        )}
        {filled.length > 0 && filled.length < 3 ? (
          <p className="mt-3 text-xs text-muted-foreground">Only the figures Dr. Dan Streitz has entered are shown.</p>
        ) : null}
        <ReviewLink
          href={item.review === "implants" ? "/order?offer=implant" : "/order?offer=plan"}
          name={offer.name}
          price={offer.price}
          implant={item.review === "implants"}
        />
      </div>
    </article>
  );
}

function ReviewLink({
  href,
  name,
  price,
  implant,
}: {
  href: string;
  name: string;
  price: number;
  implant: boolean;
}) {
  const label = implant ? "Review my implant plan only" : "Review my full treatment plan";
  return (
    <p className="mt-6">
      <Link href={href} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
        {label}, <EmphasizedPrice amount={formatPrice(price)} className="text-base" />
      </Link>
      <span className="mt-1 block text-xs text-muted-foreground">{name}</span>
    </p>
  );
}
