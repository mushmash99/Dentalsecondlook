import { isCountry } from "@/config/site";
import {
  checkoutOffers,
  checkoutReady,
  fileAllowed,
  isCheckoutOffer,
  maxFileBytes,
  maxFiles,
  safeFileName,
} from "@/lib/checkout";
import { saveOrderFile } from "@/lib/files";
import { attachStripeSession, insertOrder } from "@/lib/orders";
import { createCheckoutSession } from "@/lib/stripe";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (!checkoutReady()) {
    return Response.json({ error: "Checkout opens shortly." }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "The form could not be read." }, { status: 400 });
  }

  const name = text(form.get("name"), 80);
  const email = text(form.get("email"), 120).toLowerCase();
  const country = text(form.get("country"), 60);
  const offer = text(form.get("offer"), 20);
  const quoteAmount = text(form.get("quoteAmount"), 80);
  const notes = text(form.get("notes"), 2000);
  const healthConsent = form.get("healthConsent") === "on";
  const educationalConsent = form.get("educationalConsent") === "on";

  if (name.length < 2) return Response.json({ error: "Enter your name." }, { status: 400 });
  if (!emailPattern.test(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  if (!isCountry(country)) return Response.json({ error: "Choose the country you live in." }, { status: 400 });
  if (!isCheckoutOffer(offer)) return Response.json({ error: "Choose a review." }, { status: 400 });
  if (!healthConsent || !educationalConsent) {
    return Response.json({ error: "Both consent boxes are required." }, { status: 400 });
  }

  const files = form
    .getAll("files")
    .filter((item): item is File => item instanceof File && item.size > 0 && item.name.trim().length > 0);

  if (files.length === 0) {
    return Response.json({ error: "Add the treatment plan, quote, or images you want reviewed." }, { status: 400 });
  }
  if (files.length > maxFiles) {
    return Response.json({ error: `You can upload up to ${maxFiles} files.` }, { status: 400 });
  }
  for (const file of files) {
    if (!fileAllowed(file.name)) {
      return Response.json(
        { error: "Use PDF, JPG, PNG, HEIC, WebP, DICOM .dcm, or zip files." },
        { status: 400 },
      );
    }
    if (file.size > maxFileBytes) {
      return Response.json({ error: "Each file must be 25MB or smaller." }, { status: 400 });
    }
  }

  const orderId = crypto.randomUUID();
  const fileKeys: string[] = [];
  const usedNames = new Set<string>();
  try {
    for (const file of files) {
      let filename = safeFileName(file.name);
      if (usedNames.has(filename)) filename = `${fileKeys.length + 1}-${filename}`;
      usedNames.add(filename);
      const key = `orders/${orderId}/${filename}`;
      await saveOrderFile(key, await file.arrayBuffer(), file.type);
      fileKeys.push(key);
    }

    await insertOrder({
      id: orderId,
      offer,
      amountCents: checkoutOffers[offer].amountCents,
      name,
      email,
      country,
      quoteAmount,
      notes,
      fileKeys,
    });

    const origin = new URL(request.url).origin;
    const session = await createCheckoutSession({ orderId, offer, email, origin });
    if (!session.url || !session.id) {
      return Response.json({ error: "We could not open checkout. Please try again." }, { status: 502 });
    }
    await attachStripeSession(orderId, session.id);
    return Response.json({ url: session.url });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "We could not open checkout. Please try again." }, { status: 500 });
  }
}

function text(value: FormDataEntryValue | null, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}
