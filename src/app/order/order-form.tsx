"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { countryGroups } from "@/config/site";
import { disclaimer } from "@/config/site";
import {
  checkoutOffers,
  fileAllowed,
  maxFileBytes,
  maxFiles,
  refundLine,
  type CheckoutOfferId,
} from "@/lib/checkout";

const fieldClass =
  "h-11 w-full min-w-0 rounded-none border border-input bg-transparent px-3 text-base focus-visible:ring-primary/30";

export function OrderForm({
  checkoutReady,
  initialOffer,
}: {
  checkoutReady: boolean;
  initialOffer: CheckoutOfferId | "";
}) {
  const [offer, setOffer] = useState<CheckoutOfferId | "">(initialOffer);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const selected = offer ? checkoutOffers[offer] : null;

  const fileLabel = useMemo(() => {
    if (files.length === 0) return "No files yet.";
    return files.map((file) => file.name).join(", ");
  }, [files]);

  function addFiles(list: FileList | File[]) {
    const incoming = [...list];
    const next = [...files];
    for (const file of incoming) {
      if (next.length >= maxFiles) {
        setError(`You can upload up to ${maxFiles} files.`);
        break;
      }
      if (!fileAllowed(file.name)) {
        setError("Use PDF, JPG, PNG, HEIC, WebP, DICOM .dcm, or zip files.");
        continue;
      }
      if (file.size > maxFileBytes) {
        setError("Each file must be 25MB or smaller.");
        continue;
      }
      next.push(file);
    }
    setFiles(next);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!checkoutReady) {
      setError("Checkout opens shortly.");
      return;
    }
    if (!offer) {
      setError("Choose a review.");
      return;
    }
    const form = new FormData(event.currentTarget);
    form.delete("files");
    for (const file of files) form.append("files", file);

    setPending(true);
    try {
      const response = await fetch("/api/orders", { method: "POST", body: form });
      const payload = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (!response.ok || !payload?.url) {
        setError(payload?.error || "We could not open checkout. Please try again.");
        return;
      }
      window.location.assign(payload.url);
    } catch {
      setError("We could not open checkout. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="min-w-0" noValidate>
      <fieldset className="min-w-0">
        <legend className="text-sm font-semibold">Choose a review</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {(Object.keys(checkoutOffers) as CheckoutOfferId[]).map((id) => {
            const item = checkoutOffers[id];
            const active = offer === id;
            return (
              <label
                key={id}
                className={`block min-w-0 cursor-pointer border p-4 ${active ? "border-primary bg-white" : "border-border"}`}
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="offer"
                  value={id}
                  checked={active}
                  onChange={() => setOffer(id)}
                  required
                />
                <span className="block text-sm font-semibold">{item.label}</span>
                <span className="mt-2 block font-heading text-4xl leading-none font-semibold tracking-[-0.03em] text-gold tabular-nums">
                  {item.priceLabel}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.productName}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid min-w-0 gap-5 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" required className={fieldClass} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required className={fieldClass} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
          <Label htmlFor="country">Country</Label>
          <select id="country" name="country" required defaultValue="" className={fieldClass}>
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
        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
          <Label htmlFor="quoteAmount">Quote or plan total (optional)</Label>
          <Input id="quoteAmount" name="quoteAmount" className={fieldClass} />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
          <Label htmlFor="notes">Notes or questions</Label>
          <Textarea id="notes" name="notes" rows={4} className="min-w-0 rounded-none" />
        </div>
      </div>

      <div className="mt-8 min-w-0">
        <Label htmlFor="files">Treatment plan, quote, X-rays, or photos</Label>
        <div
          className={`mt-2 border border-dashed px-4 py-8 text-center ${dragging ? "border-primary bg-white" : "border-border"}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            addFiles(event.dataTransfer.files);
          }}
        >
          <p className="text-sm text-muted-foreground">Drag files here, or choose them.</p>
          <input
            id="files"
            className="mt-3 block w-full min-w-0 text-sm"
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png,.heic,.heif,.webp,.dcm,.zip,application/pdf,image/jpeg,image/png,image/webp,image/heic,application/zip"
            onChange={(event) => {
              if (event.target.files) addFiles(event.target.files);
              event.target.value = "";
            }}
          />
          <p className="mt-3 text-xs leading-relaxed break-words text-muted-foreground">
            PDF, JPG, PNG, HEIC, WebP, DICOM .dcm, or zip. Up to {maxFiles} files, 25MB each.
          </p>
        </div>
        <ul className="mt-3 space-y-2">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="flex min-w-0 items-center justify-between gap-3 text-sm">
              <span className="min-w-0 break-all">{file.name}</span>
              <button
                type="button"
                className="shrink-0 text-sm font-medium text-primary"
                onClick={() => setFiles(files.filter((_, item) => item !== index))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <p className="sr-only">{fileLabel}</p>
      </div>

      <div className="mt-8 space-y-4">
        <label className="flex min-w-0 items-start gap-3 text-sm leading-relaxed">
          <input className="mt-1" type="checkbox" name="healthConsent" required />
          <span>I consent to Dr. Dan Streitz reviewing the health information I upload for this written second opinion.</span>
        </label>
        <label className="flex min-w-0 items-start gap-3 text-sm leading-relaxed">
          <input className="mt-1" type="checkbox" name="educationalConsent" required />
          <span>
            I understand this is an educational second opinion, not an exam or diagnosis, and doesn&apos;t replace an
            in-person visit.
          </span>
        </label>
      </div>

      <p className="mt-8 border border-border bg-white p-4 text-sm leading-relaxed">{disclaimer.opinion}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{refundLine}</p>

      {error ? (
        <p className="mt-4 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      {checkoutReady ? (
        <div className="mt-6">
          <Button type="submit" disabled={pending} className="h-12 px-6 text-base">
            {pending ? "Opening checkout…" : selected ? `Pay ${selected.priceLabel}` : "Pay"}
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">Secure checkout by Stripe</p>
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted-foreground">Checkout opens shortly.</p>
      )}
    </form>
  );
}
