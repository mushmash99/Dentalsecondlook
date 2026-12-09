/**
 * Sample report. This is the only file to edit for the demo's content.
 *
 * Leave every clinical string empty until Dr. Dan Streitz writes it.
 * Do not guess status, restorations, findings, or urgency from the image.
 *
 * Marker `x` and `y` are percentages of the radiograph, from the top-left.
 * Tooth 1 is the patient's upper right third molar (the left side of a
 * standard panoramic film marked R).
 *
 * To swap in a different X-ray:
 * 1. Put the file in `public/radiographs/` and set `radiograph.src`.
 * 2. Replace `radiograph.credit` with the new author, title, source, and license.
 * 3. Move each tooth's `x` and `y`, and any restoration marker, onto the new film.
 *
 * A restoration marker stays hidden until its `label` is filled in and its
 * coordinates are not both 0.
 */

export type ToothNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
  | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16
  | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24
  | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32;

export type ToothStatus = "" | "present" | "missing";
export type Urgency = "" | "urgent" | "soon" | "monitor" | "optional";

export type ToothFindings = {
  universal: ToothNumber;
  x: number;
  y: number;
  status: ToothStatus;
  restorations: string;
  findings: string;
  /** Shown as "Possible findings to discuss with your dentist". */
  discuss: string;
  options: string;
  urgency: Urgency;
};

export type RestorationMarker = {
  id: string;
  universal: ToothNumber | null;
  x: number;
  y: number;
  label: string;
};

export const urgencyLabels: Record<Exclude<Urgency, "">, string> = {
  urgent: "Urgent",
  soon: "Soon",
  monitor: "Monitor",
  optional: "Optional",
};

export const statusLabels: Record<Exclude<ToothStatus, "">, string> = {
  present: "Present",
  missing: "Missing",
};

const blank = {
  status: "" as const,
  restorations: "",
  findings: "",
  discuss: "",
  options: "",
  urgency: "" as const,
};

function tooth(universal: ToothNumber, x: number, y: number): ToothFindings {
  return { universal, x, y, ...blank };
}

export const sampleReport = {
  radiograph: {
    src: "/radiographs/panoramic-sample.jpg",
    width: 2816,
    height: 1540,
    credit: {
      title: "Panoramicfilm.JPG",
      author: "DRosenbach",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Panoramicfilm.JPG",
      license: "Public domain",
      licenseNote:
        "Released into the public domain by the copyright holder on Wikimedia Commons.",
    },
  },
  summary: {
    keyConcerns: "",
    canWait: "",
    questions: "",
  },
  /**
   * Upper arch, viewer's left to right: 1–16.
   * Lower arch, viewer's left to right: 32 back to 17.
   * Positions are a numbering overlay, not a judgment that a tooth is present.
   */
  teeth: [
    tooth(1, 21.5, 52.2),
    tooth(2, 25.2, 53.0),
    tooth(3, 28.8, 53.8),
    tooth(4, 32.4, 54.6),
    tooth(5, 36.0, 55.2),
    tooth(6, 39.6, 55.8),
    tooth(7, 43.2, 56.2),
    tooth(8, 47.0, 56.6),
    tooth(9, 53.0, 56.6),
    tooth(10, 56.8, 56.2),
    tooth(11, 60.4, 55.8),
    tooth(12, 64.0, 55.2),
    tooth(13, 67.6, 54.6),
    tooth(14, 71.2, 53.8),
    tooth(15, 74.8, 53.0),
    tooth(16, 78.5, 52.2),
    tooth(17, 78.5, 72.8),
    tooth(18, 74.8, 71.9),
    tooth(19, 71.2, 70.9),
    tooth(20, 67.6, 70.1),
    tooth(21, 64.0, 69.4),
    tooth(22, 60.4, 68.9),
    tooth(23, 56.8, 68.5),
    tooth(24, 53.0, 68.3),
    tooth(25, 47.0, 68.3),
    tooth(26, 43.2, 68.5),
    tooth(27, 39.6, 68.9),
    tooth(28, 36.0, 69.4),
    tooth(29, 32.4, 70.1),
    tooth(30, 28.8, 70.9),
    tooth(31, 25.2, 71.9),
    tooth(32, 21.5, 72.8),
  ],
  restorations: [
    { id: "restoration-1", universal: null, x: 0, y: 0, label: "" },
  ] satisfies RestorationMarker[],
};

export type NumberingSystem = "universal" | "fdi";

/** Universal 1–32 to FDI two-digit numbers. */
export function toFdi(universal: number) {
  if (universal >= 1 && universal <= 8) return 19 - universal;
  if (universal >= 9 && universal <= 16) return 12 + universal;
  if (universal >= 17 && universal <= 24) return 55 - universal;
  return universal + 16;
}

export function formatToothNumber(universal: number, system: NumberingSystem) {
  return system === "fdi" ? String(toFdi(universal)) : String(universal);
}

export function fieldIsWritten(value: string) {
  const text = value.trim();
  return text.length > 0 && !/^todo\b/i.test(text);
}

export function toothIsWritten(toothRecord: ToothFindings) {
  return (
    fieldIsWritten(toothRecord.status) ||
    fieldIsWritten(toothRecord.restorations) ||
    fieldIsWritten(toothRecord.findings) ||
    fieldIsWritten(toothRecord.discuss) ||
    fieldIsWritten(toothRecord.options) ||
    fieldIsWritten(toothRecord.urgency)
  );
}

export function restorationIsVisible(marker: RestorationMarker) {
  return fieldIsWritten(marker.label) && (marker.x !== 0 || marker.y !== 0);
}

export function sampleReportIsWritten() {
  const { summary } = sampleReport;
  return (
    sampleReport.teeth.some(toothIsWritten) ||
    sampleReport.restorations.some(restorationIsVisible) ||
    fieldIsWritten(summary.keyConcerns) ||
    fieldIsWritten(summary.canWait) ||
    fieldIsWritten(summary.questions)
  );
}
