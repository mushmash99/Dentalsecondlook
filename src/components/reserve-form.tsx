"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  countryGroups,
  disclaimer,
  formatPrice,
  offerList,
  offers,
  priceNote,
  qualifiesForClinicalSecondOpinion,
  quoteBands,
  type OfferId,
  type TrackedPage,
} from "@/config/site";

const fieldClass =
  "h-11 rounded-lg bg-card px-3 text-base md:text-base focus-visible:ring-primary/30";

export function ReserveForm({ offerId, page }: { offerId: OfferId; page: TrackedPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [region, setRegion] = useState("");
  const [offer, setOffer] = useState<OfferId>(offerId);
  const [quoteAmount, setQuoteAmount] = useState("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  const selected = offers[offer];
  const clinical = qualifiesForClinicalSecondOpinion(country, region);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          country,
          region,
          offer,
          quoteAmount,
          note,
          page,
          website,
        }),
      });
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setError(payload?.error || "Something went wrong. Please try again.");
        return;
      }
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-card p-7 md:p-9" role="status">
        <p className="text-sm font-semibold tracking-[0.14em] text-primary uppercase">Reservation received</p>
        <h3 className="mt-3 font-heading text-3xl">You’re on the list.</h3>
        <p className="mt-4 leading-relaxed">
          We’ll email {email} when a review spot opens. There is nothing to pay today. Please don’t send X-rays,
          photos, or health records yet. When a spot opens, we will ask for explicit consent before any health
          information is collected.
        </p>
        {clinical ? (
          <p className="mt-4 leading-relaxed">
            You listed Florida or Illinois. A review for a resident there can be a clinical second opinion. It still
            does not replace an in-person exam.
          </p>
        ) : (
          <p className="mt-4 leading-relaxed">
            The report is educational worldwide. A clinical second opinion is available only to Florida and Illinois
            residents.
          </p>
        )}
        <p className="mt-4 text-sm text-muted-foreground">
          {selected.name} is {formatPrice(selected.price)}. {priceNote}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-xl border border-border bg-card p-7 md:p-9" noValidate>
      <div className="max-w-xl">
        <h3 className="font-heading text-3xl">Reserve a spot</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Reviews open soon. This form holds your place. The fee is {formatPrice(selected.price)}, paid later in US
          dollars, when you send a plan. Leave out symptoms, photos, and X-rays.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="country">Country</Label>
          <select
            id="country"
            name="country"
            required
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            className={`${fieldClass} border border-input`}
          >
            <option value="">Choose a country</option>
            {countryGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.names.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="region">State or region (optional)</Label>
          <Input
            id="region"
            name="region"
            autoComplete="address-level1"
            value={region}
            onChange={(event) => setRegion(event.target.value)}
            placeholder="Florida, Ontario, Bavaria…"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="offer">Review</Label>
          <select
            id="offer"
            name="offer"
            required
            value={offer}
            onChange={(event) => setOffer(event.target.value as OfferId)}
            className={`${fieldClass} border border-input`}
          >
            {offerList.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({formatPrice(item.price)})
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="quoteAmount">Approximate quote amount</Label>
          <select
            id="quoteAmount"
            name="quoteAmount"
            required
            value={quoteAmount}
            onChange={(event) => setQuoteAmount(event.target.value)}
            className={`${fieldClass} border border-input`}
          >
            <option value="">Choose a range</option>
            {quoteBands.map((band) => (
              <option key={band} value={band}>
                {band}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">Use the number on your quote, in the currency it was written.</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-1.5">
        <Label htmlFor="note">Note (optional)</Label>
        <Textarea
          id="note"
          name="note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          maxLength={600}
          placeholder="Anything useful about the quote. No clinical details yet."
          className="min-h-28 bg-card text-base md:text-base"
        />
      </div>

      <div className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
        <label>
          Company website
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </label>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{isClinicalStateMessage(clinical)}</p>

      {error ? (
        <p className="mt-4 text-sm font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <Button type="submit" disabled={pending} className="mt-6 h-12 px-6 text-base">
        {pending ? "Sending…" : "Get my review"}
      </Button>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
        {priceNote} {disclaimer.privacy} By reserving a spot, you agree we can email you about this review.
      </p>
    </form>
  );
}

function isClinicalStateMessage(clinical: boolean) {
  if (clinical) {
    return "You listed Florida or Illinois. A review for a resident there can be a clinical second opinion. It still does not replace an in-person exam. Everywhere else, the report is educational.";
  }
  return "The report is educational worldwide. A clinical second opinion is available only to residents of Florida and Illinois.";
}
