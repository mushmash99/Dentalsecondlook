/**
 * Dental price guide.
 *
 * Fill `low`, `typical`, and `high` with USD amounts when Dr. Streitz supplies them.
 * Leave them as "" until then. Do not invent numbers.
 * A CDT code is included only when it matches the description. Omit it otherwise.
 */

import type { OfferId } from "@/config/site";

export type PriceAmounts = {
  /** USD. Leave "" until filled in. */
  low: string;
  /** USD. Leave "" until filled in. */
  typical: string;
  /** USD. Leave "" until filled in. */
  high: string;
};

export type PriceGuideItem = {
  id: string;
  name: string;
  /** Shown only when set. */
  cdt?: string;
  description: string;
  priceDrivers: string;
  /** Which review the entry's CTA opens. */
  review: OfferId;
  prices: PriceAmounts;
};

export type PriceGuideGroup = {
  id: string;
  title: string;
  items: PriceGuideItem[];
};

const emptyPrices: PriceAmounts = { low: "", typical: "", high: "" };

export const priceEstimateLabel = "Dr. Streitz's estimate based on 12 years in practice";

export const fairHealthUrl = "https://www.fairhealthconsumer.org/";

export const priceGuideGroups: PriceGuideGroup[] = [
  {
    id: "implants",
    title: "Implants",
    items: [
      {
        id: "single-implant",
        name: "Single implant, with post, abutment, and crown",
        description: "A replacement for one missing tooth: the implant in the bone, the connector, and the crown on top.",
        priceDrivers:
          "The fee moves with the implant brand, whether the abutment and crown are custom, and whether grafting or a specialist is required.",
        review: "implants",
        prices: { ...emptyPrices },
      },
      {
        id: "implant-bridge",
        name: "Implant-supported bridge",
        description: "A bridge held up by implants rather than by neighboring natural teeth.",
        priceDrivers:
          "The fee moves with how many implants and teeth are involved, the materials, and any preparatory surgery.",
        review: "implants",
        prices: { ...emptyPrices },
      },
      {
        id: "full-arch",
        name: "All-on-4 or other full-arch treatment, per arch",
        description: "A full set of teeth on one jaw, supported by several implants.",
        priceDrivers:
          "The fee moves with the number of implants, provisional versus final teeth, the material of the bridge, and whether bone surgery is included.",
        review: "implants",
        prices: { ...emptyPrices },
      },
      {
        id: "bone-graft",
        name: "Bone graft",
        description: "Added bone where the jaw is too thin or too short to support a tooth or an implant.",
        priceDrivers:
          "The fee moves with the size of the site, the graft material, and whether it is done at the same time as an extraction or implant.",
        review: "implants",
        prices: { ...emptyPrices },
      },
      {
        id: "sinus-lift",
        name: "Sinus lift",
        description: "A graft that raises the sinus floor so an upper back implant has enough bone.",
        priceDrivers:
          "The fee moves with the surgical approach, the amount of grafting, and whether implants are placed at the same visit.",
        review: "implants",
        prices: { ...emptyPrices },
      },
    ],
  },
  {
    id: "restorations",
    title: "Crowns, bridges, and veneers",
    items: [
      {
        id: "crown",
        name: "Crown, porcelain or ceramic",
        cdt: "D2740",
        description: "A cap that covers a damaged tooth, made of porcelain or ceramic.",
        priceDrivers:
          "The fee moves with the material, whether a buildup or root canal is also needed, and whether a specialist makes it.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "bridge",
        name: "Bridge, three units",
        description: "A false tooth held in place by crowns on the teeth to either side.",
        priceDrivers:
          "The fee moves with the material, the condition of the supporting teeth, and whether any of them need further treatment first.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "veneer",
        name: "Porcelain veneer",
        cdt: "D2962",
        description: "A thin porcelain facing bonded to the front of a tooth, made in a laboratory.",
        priceDrivers:
          "The fee moves with how many teeth are treated, how much enamel is removed, and the laboratory.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "inlay-onlay",
        name: "Inlay or onlay",
        description: "A lab-made filling that sits inside the tooth or covers one or more cusps.",
        priceDrivers:
          "The fee moves with the material, how much of the tooth is covered, and whether it replaces a large existing filling.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
    ],
  },
  {
    id: "endodontics-surgery",
    title: "Root canals and extractions",
    items: [
      {
        id: "root-canal",
        name: "Root canal, front, premolar, or molar",
        cdt: "D3310 front, D3320 premolar, D3330 molar",
        description: "Treatment of the nerve space inside a tooth. The code, and usually the fee, depends on which tooth it is.",
        priceDrivers:
          "A molar is more work than a front tooth. A specialist, a retreat, or a final crown also changes the fee.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "extraction-simple",
        name: "Extraction, simple",
        cdt: "D7140",
        description: "Removal of an erupted tooth or exposed root with forceps, without cutting bone.",
        priceDrivers: "The fee moves with the tooth, infection, and whether sedation is included.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "extraction-surgical",
        name: "Extraction, surgical",
        cdt: "D7210",
        description: "Removal of an erupted tooth that needs bone removal or sectioning.",
        priceDrivers:
          "The fee moves with how much bone or tooth has to be divided, and whether sedation is included.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "wisdom-tooth",
        name: "Wisdom tooth extraction",
        description: "Removal of a third molar, which may be fully erupted or still under the gum or bone.",
        priceDrivers:
          "The fee moves with impaction, how close the tooth is to the nerve, and whether several wisdom teeth are removed together.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
    ],
  },
  {
    id: "dentures",
    title: "Dentures and appliances",
    items: [
      {
        id: "full-denture",
        name: "Full denture, one arch",
        cdt: "D5110 upper, D5120 lower",
        description: "A removable denture that replaces all the teeth on the upper or the lower jaw.",
        priceDrivers:
          "The fee moves with the quality of the teeth and base, the number of visits, and whether an immediate denture is made at the time of extractions.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "partial-denture",
        name: "Partial denture, cast metal framework",
        cdt: "D5213 upper, D5214 lower",
        description: "A removable partial that uses a cast metal framework to replace some missing teeth.",
        priceDrivers:
          "The fee moves with how many teeth are replaced, the clasps and framework, and whether the remaining teeth need work first.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "night-guard",
        name: "Night guard, hard, full arch",
        cdt: "D9944",
        description: "A hard appliance worn over a full arch, usually at night, to protect the teeth.",
        priceDrivers:
          "The fee moves with whether it is made in office or by a lab, and whether it is a simple guard or part of a bite adjustment.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
    ],
  },
  {
    id: "periodontics-fillings",
    title: "Cleanings and fillings",
    items: [
      {
        id: "deep-cleaning",
        name: "Deep cleaning, per quadrant",
        cdt: "D4341",
        description:
          "Scaling and root planing when four or more teeth in a quadrant need cleaning below the gumline. A smaller area uses a different code.",
        priceDrivers:
          "The fee is usually quoted per quadrant. It moves with how many quadrants are treated and whether anesthesia or an antibiotic is added.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
      {
        id: "filling",
        name: "Tooth-colored filling",
        description: "A resin-based composite filling. The code depends on the tooth and how many surfaces are repaired.",
        priceDrivers:
          "The fee moves with the number of surfaces, whether the tooth is in front or in back, and whether an old filling or decay is being replaced.",
        review: "treatment-plan",
        prices: { ...emptyPrices },
      },
    ],
  },
];

export const priceGuideFaqs = [
  {
    question: "Why are there no dollar amounts yet?",
    answer:
      "The low, typical, and high fields are reserved for Dr. Streitz. They stay blank until he enters them. This page does not use outside fee databases or guessed numbers.",
  },
  {
    question: "Will these ranges be what I am charged?",
    answer:
      "No. A published range is context for a quote you already have. Your fee depends on the tooth, the materials, the clinician, and where you live. It is not a promised price.",
  },
  {
    question: "Do the ranges apply outside the United States?",
    answer:
      "The figures, once added, will be in US dollars and reflect Dr. Streitz’s clinical experience. Fees in Canada, the United Kingdom, the European Union, Australia, and New Zealand can differ a great deal. The guide is still a way to see what tends to change a fee.",
  },
  {
    question: "How is this different from FAIR Health?",
    answer:
      "FAIR Health publishes U.S. charge estimates by ZIP code from its own dataset. This guide does not copy that data. It will show Dr. Streitz’s own ranges, with a note on what drives each fee, and a link if you want a ZIP-code lookup.",
  },
  {
    question: "What if my quote looks high?",
    answer:
      "You can ask for a written review of the plan and the quote. Implant, All-on-4, and full-arch quotes use the implant review. Other plans use the treatment-plan review. The review does not promise a lower price.",
  },
] as const;

export function priceIsWritten(value: string) {
  const text = value.trim();
  return text.length > 0 && !/^todo\b/i.test(text);
}

export function itemHasPrices(item: PriceGuideItem) {
  return (
    priceIsWritten(item.prices.low) ||
    priceIsWritten(item.prices.typical) ||
    priceIsWritten(item.prices.high)
  );
}
