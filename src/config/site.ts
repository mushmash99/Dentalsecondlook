/**
 * Brand, prices, and founder facts.
 * Change `brand.name` and each offer's `price` to update the whole site.
 * Prices are US dollars.
 */

export const brand = {
  name: "Dental Second Look",
  /**
   * Canonical origin. The domain is not purchased yet.
   * Change this one string when dentalsecondlook.com is connected.
   */
  url: "https://dentalsecondlook.com",
  description:
    "Dentist-reviewed written reports on dental treatment plans and quotes for patients in the United States, Canada, the United Kingdom, the European Union, Australia, and New Zealand.",
} as const;

export const markets =
  "the United States, Canada, the United Kingdom, the European Union, Australia, and New Zealand";

export const founder = {
  name: "Dan Streitz",
  credentials: "DMD, FAGD, FICOI",
  fullName: "Dan Streitz, DMD, FAGD, FICOI",
  training: "U.S.-trained",
  yearsExperience: 12,
  licenses: ["Florida", "Illinois"] as const,
  dentalXp: "Dental XP implant fellowship",
  reviews: "1,000+ five-star Google reviews from his clinical practice",
  character: "Patients consistently praised his honesty and integrity.",
  fellowships: [
    {
      abbr: "FAGD",
      expansion: "Fellow, Academy of General Dentistry",
      note: "Among the youngest in Illinois to earn it.",
    },
    {
      abbr: "FICOI",
      expansion: "Fellow, International Congress of Oral Implantologists",
      note: "A fellowship in oral implantology.",
    },
  ],
} as const;

/** The decision size named by the founder for implant quotes. Not a promised fee. */
export const implantDecision = "$15,000–$25,000";

export const practiceNote =
  "Credential marks are set in type. Official organization logos are not used.";

export const turnaround = "within 48 hours";

export const offers = {
  implants: {
    id: "implants",
    path: "/implants",
    name: "Implant Quote Review",
    price: 39,
    navLabel: "Implant quotes",
    scope: "Implant, All-on-4, and full-arch quotes",
  },
  "treatment-plan": {
    id: "treatment-plan",
    path: "/treatment-plan",
    name: "Treatment Plan Review",
    price: 19,
    navLabel: "Treatment plans",
    scope: "Crowns, root canals, deep cleanings, and other dental plans",
  },
} as const;

export type OfferId = keyof typeof offers;

export const offerList = [offers.implants, offers["treatment-plan"]] as const;

export const trackedPages = ["/", offers.implants.path, offers["treatment-plan"].path] as const;

export type TrackedPage = (typeof trackedPages)[number];

/** Approximate size of the patient's own quote, in whatever currency it was written. */
export const quoteBands = [
  "Under 500",
  "500–1,000",
  "1,000–4,000",
  "4,000–10,000",
  "10,000–25,000",
  "25,000–50,000",
  "Over 50,000",
  "I don't have a quote yet",
] as const;

export type QuoteBand = (typeof quoteBands)[number];

export const countryGroups = [
  { label: "United States", names: ["United States"] },
  { label: "Canada", names: ["Canada"] },
  { label: "United Kingdom", names: ["United Kingdom"] },
  {
    label: "European Union",
    names: [
      "Austria",
      "Belgium",
      "Bulgaria",
      "Croatia",
      "Cyprus",
      "Czechia",
      "Denmark",
      "Estonia",
      "Finland",
      "France",
      "Germany",
      "Greece",
      "Hungary",
      "Ireland",
      "Italy",
      "Latvia",
      "Lithuania",
      "Luxembourg",
      "Malta",
      "Netherlands",
      "Poland",
      "Portugal",
      "Romania",
      "Slovakia",
      "Slovenia",
      "Spain",
      "Sweden",
    ],
  },
  { label: "Australia and New Zealand", names: ["Australia", "New Zealand"] },
  { label: "Somewhere else", names: ["Other"] },
] as const;

type CountryGroup = (typeof countryGroups)[number];
export type Country = CountryGroup["names"][number];

export const countries: readonly Country[] = countryGroups.flatMap((group) => [...group.names]);

export function isCountry(value: string): value is Country {
  return (countries as readonly string[]).includes(value);
}

export function isOfferId(value: string): value is OfferId {
  return value in offers;
}

/** Clinical second opinion is only possible for Florida and Illinois residents. */
export function qualifiesForClinicalSecondOpinion(country: string, region: string) {
  if (country !== "United States") return false;
  const value = region.trim().toLowerCase().replace(/\./g, "");
  return value === "florida" || value === "fl" || value === "illinois" || value === "il";
}

export function formatPrice(amount: number) {
  return `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(amount)}`;
}

export const priceNote = "Prices in USD.";

export const disclaimer = {
  audience: `${brand.name} is for patients in ${markets}.`,
  service:
    "The report is educational worldwide. It does not establish a dentist–patient relationship, does not diagnose or treat, and does not replace an in-person examination by a licensed dentist.",
  clinical:
    "A clinical second opinion is available only to residents of Florida and Illinois, where Dr. Streitz holds an active dental license.",
  limits:
    "A review uses the materials you choose to share and cannot account for findings that would only be apparent in person.",
  process:
    "Reports are drafted with technology, then reviewed and signed off by Dr. Streitz. He does not hand-write every line.",
  savings:
    "A report may describe what a fair fee looks like. It does not promise a lower price or any specific savings.",
  privacy:
    "We will ask for explicit consent before collecting any health information. This reservation form does not collect health records, photos, or X-rays.",
  prices: priceNote,
} as const;

export const privacySummary =
  "We collect your name, email, country, an optional state or region, the offer you select, an approximate quote amount, and any note you choose to add so we can email you when a review spot opens. We count page views and clicks on “Get my review” so we can compare the offers. We do not sell your information. We will ask for explicit consent before collecting any health information.";
