import { founder, practiceNote } from "@/config/site";
import { practiceReputation } from "@/data/testimonials";

const marks = [
  { mark: "DMD", detail: "Doctor of Dental Medicine" },
  {
    mark: "FAGD",
    detail: founder.fellowships[0].expansion,
    note: founder.fellowships[0].note,
  },
  {
    mark: "FICOI",
    detail: founder.fellowships[1].expansion,
    note: founder.fellowships[1].note,
  },
  { mark: "Dental XP", detail: "Implant fellowship" },
  { mark: "12 years", detail: "Of clinical practice" },
  { mark: "FL · IL", detail: "Active dental licenses" },
];

export function Credentials({ emphasis = false }: { emphasis?: boolean }) {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">The dentist</p>
        <h2 className="mt-4 text-4xl leading-[1.05] font-normal tracking-[-0.03em] md:text-5xl">
          {founder.name}
          <span className="mt-2 block text-[0.55em] tracking-[0.08em] text-gold uppercase">
            {founder.credentials}
          </span>
        </h2>
        <p className="mt-6 max-w-md leading-relaxed">
          {emphasis
            ? "The implant review is read by a Fellow of the International Congress of Oral Implantologists, with a Dental XP implant fellowship behind it."
            : "An independent review from a U.S.-trained dentist who no longer practices clinically."}
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          He does not sell treatment and has no chair to fill. Reports are drafted with technology, then reviewed and
          signed off by him. He does not hand-write every line.
        </p>
        <HeadshotSlot />
      </div>
      <div className="lg:col-span-7">
        <ul className="border-t border-border">
          {marks.map((item) => (
            <li key={item.mark} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <p className="font-heading text-2xl tracking-[-0.03em] text-foreground">{item.mark}</p>
              <div>
                <p className="leading-snug">{item.detail}</p>
                {"note" in item && item.note ? (
                  <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                ) : null}
              </div>
            </li>
          ))}
          <li className="grid gap-1 border-b border-border py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
            <p className="font-heading text-2xl tracking-[-0.03em]">1,000+</p>
            <div>
              <p className="leading-snug">{practiceReputation.summary}</p>
              <p className="mt-1 text-sm text-muted-foreground">{practiceReputation.praise}</p>
              <p className="mt-1 text-sm text-muted-foreground">{practiceReputation.attribution}</p>
            </div>
          </li>
        </ul>
        <p className="mt-4 text-xs text-muted-foreground">{practiceNote}</p>
      </div>
    </div>
  );
}

function HeadshotSlot() {
  return (
    <figure className="mt-8 max-w-xs">
      <div className="flex aspect-[4/5] items-end border border-dashed border-foreground/25 bg-white p-5">
        <figcaption>
          <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-gold uppercase">Portrait to be added</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Reserved for a photograph of Dr. Streitz. The clinicians elsewhere on this site are not him, and they are
            not Dental Second Look patients.
          </p>
        </figcaption>
      </div>
    </figure>
  );
}
