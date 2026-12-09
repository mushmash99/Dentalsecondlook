export const checkoutOffers = {
  plan: {
    id: "plan",
    amountCents: 2900,
    productName: "Treatment Plan Second Opinion",
    label: "Full treatment plan review",
    priceLabel: "$29",
  },
  implant: {
    id: "implant",
    amountCents: 3900,
    productName: "Implant Quote Second Opinion",
    label: "Implant treatment review only",
    priceLabel: "$39",
  },
} as const;

export type CheckoutOfferId = keyof typeof checkoutOffers;

export const refundLine =
  "Full refund if your review hasn't started. Email us within 48 hours of payment.";

export const maxFiles = 10;
export const maxFileBytes = 25 * 1024 * 1024;

const allowedExtensions = new Set(["pdf", "jpg", "jpeg", "png", "heic", "heif", "webp", "dcm", "zip"]);

export function isCheckoutOffer(value: string): value is CheckoutOfferId {
  return value === "plan" || value === "implant";
}

export function stripeSecret() {
  return process.env.STRIPE_SECRET_KEY?.trim() ?? "";
}

export function checkoutReady() {
  return stripeSecret().length > 0;
}

export function fileExtension(name: string) {
  const match = name.toLowerCase().match(/\.([a-z0-9]+)$/);
  return match?.[1] ?? "";
}

export function fileAllowed(name: string) {
  return allowedExtensions.has(fileExtension(name));
}

export function safeFileName(name: string) {
  const base = name.split(/[/\\]/).pop() ?? "file";
  const cleaned = base.replace(/[^A-Za-z0-9._-]+/g, "_").replace(/^\.+/, "").slice(0, 120);
  return cleaned || "file";
}
