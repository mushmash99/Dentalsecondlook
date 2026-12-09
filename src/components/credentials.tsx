import { Headshot } from "@/components/headshot";
import { founder, licenseLine, practiceNote } from "@/config/site";
import { practiceReputation } from "@/data/testimonials";

const marks = [
  { mark: "DMD", detail: "Doctor of Dental Medicine" },
  {
    mark: "FAGD",
    detail: founder.fellowships[0].expansion,
  },
  {
    mark: "FICOI",
    detail: founder.fellowships[1].expansion,
    note: founder.fellowships[1].note,
  },
  { mark: "Dental XP", detail: "Implant fellowship" },
];

export function Credentials({ emphasis = false }: { emphasis?: boolean }) {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Headshot />
        <p className="mt-8 text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">The dentist</p>
        <h2 className="mt-4 text-4xl leading-[1.05] font-normal tracking-[-0.03em] md:text-5xl">
          {founder.name}
          <span className="mt-2 block text-[0.55em] tracking-[0.08em] text-gold uppercase">
            {founder.credentials}
          </span>
        </h2>
        <p className="mt-6 max-w-md leading-relaxed">
          {emphasis
            ? "The implant review is read by a Fellow of the International Congress of Oral Implantologists, with a Dental XP implant fellowship behind it."
            : "An independent written review from Dr. Dan Streitz."}
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed">
          DMD (Doctor of Dental Medicine). FAGD (Fellow, Academy of General Dentistry). FICOI (Fellow,
          International Congress of Oral Implantologists).
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed">{licenseLine}</p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          He does not sell treatment and has no chair to fill. He reviews and writes every report.
        </p>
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
