/**
 * Review quotes from Dr. Streitz's former clinical practice.
 *
 * Fill these slots with quotes he supplies. Do not invent quotes, names,
 * or star ratings. Use the patient's first name and last initial only.
 *
 * The page always labels each quote as coming from his former clinical
 * practice, not from this review service. Leave a field blank until you
 * have the real words.
 *
 * Example, once you have a real quote:
 * {
 *   id: "slot-1",
 *   quote: "The sentence the patient actually wrote.",
 *   firstName: "Maria",
 *   lastInitial: "L",
 * }
 */

export type PracticeReview = {
  id: string;
  /** TODO: the patient's words. Leave "" until a real quote is supplied. */
  quote: string;
  /** TODO: first name only. */
  firstName: string;
  /** TODO: last initial only, a single letter. */
  lastInitial: string;
};

export const practiceReputation = {
  summary: "1,000+ five-star Google reviews from his clinical practice.",
  praise: "Patients consistently praised his honesty and integrity.",
  attribution:
    "These reviews are from Dr. Streitz’s former clinical practice, not from this service.",
  quoteLabel: "Former clinical practice, not this service.",
} as const;

export const practiceReviews: PracticeReview[] = [
  { id: "slot-1", quote: "", firstName: "", lastInitial: "" },
  { id: "slot-2", quote: "", firstName: "", lastInitial: "" },
  { id: "slot-3", quote: "", firstName: "", lastInitial: "" },
];

function supplied(value: string) {
  const text = value.trim();
  return text.length > 0 && !/^todo\b/i.test(text);
}

export function reviewQuote(review: PracticeReview) {
  return supplied(review.quote) ? review.quote.trim() : "";
}

export function reviewName(review: PracticeReview) {
  if (!supplied(review.firstName) || !supplied(review.lastInitial)) return "";
  const initial = review.lastInitial.trim().replace(/\./g, "").slice(0, 1).toUpperCase();
  if (!initial) return "";
  return `${review.firstName.trim()} ${initial}.`;
}
