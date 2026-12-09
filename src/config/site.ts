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
  name: "Dr. Dan Streitz",
  credentials: "DMD, FAGD, FICOI",
  fullName: "Dr. Dan Streitz",
  training: "U.S.-trained",
  dentalXp: "Dental XP implant fellowship",
  reviews: "1,000+ five-star Google reviews",
  character: "Patients consistently praised his honesty and integrity.",
  fellowships: [
    {
      abbr: "FAGD",
      expansion: "Fellow, Academy of General Dentistry",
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

export const licenseLine =
  "I hold an active U.S. dental license, trained in U.S. (American) dental schools.";

export const turnaround = "within 48 hours";
export const turnaroundLine = "Dentist-reviewed written report within 48 hours.";

/** Temporary demand notice. Set `enabled` to false to remove it. */
export const delayNotice = {
  enabled: true,
  delayMs: 5000,
  text: "Due to the overwhelming demand of submissions over the past week, your reviews may take up to 72 hours. We apologize for the inconvenience.",
} as const;

/**
 * Homepage intro video. Leave this false until the files exist.
 * Nothing renders, and the page does not request the files, while it is false.
 *
 * Required once enabled:
 *   public/video/intro.mp4
 *   public/video/intro-poster.jpg
 * Optional — set the matching field to the path, or leave it null:
 *   public/video/intro.webm
 *   public/video/intro.vtt
 */
export const INTRO_VIDEO_ENABLED = false;

export const introVideo: {
  mp4: string;
  webm: string | null;
  poster: string;
  captions: string | null;
} = {
  mp4: "/video/intro.mp4",
  webm: null,
  poster: "/video/intro-poster.jpg",
  captions: null,
};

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
    price: 29,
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

export function formatPrice(amount: number) {
  return `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(amount)}`;
}

export const priceNote = "Prices in USD.";

export const disclaimer = {
  audience: `${brand.name} is for patients in ${markets}.`,
  service:
    "The report is educational. It does not establish a dentist–patient relationship and does not replace an in-person visit.",
  opinion:
    "This review reflects the opinions of Dr. Dan Streitz. It does not qualify as an actual clinical, in-person diagnosis. This constitutes an aid in the diagnosis.",
  limits:
    "A review uses the materials you choose to share and cannot account for findings that would only be apparent in person.",
  process:
    "Reports are reviewed and written by Dr. Dan Streitz.",
  savings:
    "A report may describe what a fair fee looks like. It does not promise a lower price or any specific savings.",
  privacy:
    "Health files are collected on the order page only after you give consent.",
  prices: priceNote,
} as const;

export const privacySummary =
  "On the order page we collect your name, email, country, the review you choose, an optional quote total, notes, and the files you upload after you consent. We count page views and clicks on the review buttons so we can compare the offers. We do not sell your information.";
