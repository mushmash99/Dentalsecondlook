"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { founder } from "@/config/site";
import {
  fieldIsWritten,
  formatToothNumber,
  restorationIsVisible,
  sampleReport,
  sampleReportIsWritten,
  statusLabels,
  toothIsWritten,
  urgencyLabels,
  type NumberingSystem,
  type RestorationMarker,
  type ToothFindings,
} from "@/data/sample-report";
import { cn } from "cn";

type Selection =
  | { kind: "tooth"; universal: number }
  | { kind: "restoration"; id: string };

const filled = sampleReportIsWritten();
const reportTitle = filled
  ? `Sample report, findings by ${founder.name}`
  : "Sample report";

export function SampleReport({ preview = false }: { preview?: boolean | "phone" }) {
  const [system, setSystem] = useState<NumberingSystem>("universal");
  const [selection, setSelection] = useState<Selection>({ kind: "tooth", universal: 8 });
  const visibleRestorations = sampleReport.restorations.filter(restorationIsVisible);
  const writtenTeeth = sampleReport.teeth.filter(toothIsWritten);
  const selectedRestorationMarker =
    selection.kind === "restoration"
      ? sampleReport.restorations.find((item) => item.id === selection.id)
      : undefined;
  const linkedTooth = selectedRestorationMarker?.universal;
  const selectedTooth =
    selection.kind === "tooth"
      ? sampleReport.teeth.find((item) => item.universal === selection.universal)
      : linkedTooth == null
        ? undefined
        : sampleReport.teeth.find((item) => item.universal === linkedTooth);

  if (preview) {
    const phone = preview === "phone";
    const film = (
      <FilmStage
        system={system}
        selection={selection}
        onSelectTooth={(universal) => setSelection({ kind: "tooth", universal })}
        onSelectRestoration={(id) => setSelection({ kind: "restoration", id })}
        visibleRestorations={visibleRestorations}
        compact
      />
    );
    const chart = selectedTooth ? (
      <ToothDetail system={system} toothRecord={selectedTooth} restoration={selectedRestorationMarker} compact />
    ) : null;

    return (
      <div className={phone ? "w-[400px] bg-white text-foreground" : "w-[880px] bg-white text-foreground"}>
        <div className="flex h-11 items-center justify-between border-b border-border px-4">
          <p className="font-heading text-lg leading-none tracking-[-0.02em]">Sample report</p>
          <p className="text-[11px] font-medium tracking-[0.14em] text-gold uppercase">Universal 1–32</p>
        </div>
        {phone ? (
          <div>
            <div className="bg-zinc-950">{film}</div>
            <div className="h-44 overflow-hidden border-t border-border p-3">{chart}</div>
          </div>
        ) : (
          <div className="grid grid-cols-5">
            <div className="col-span-3 bg-zinc-950">{film}</div>
            <div className="col-span-2 overflow-hidden border-l border-border p-3">{chart}</div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div id="sample-report" className="min-w-0">
      <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Radiograph review</p>
      <h2 className="mt-3 max-w-3xl text-3xl md:text-4xl">{reportTitle}</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        A panoramic film, tooth numbers you can switch for where you live, and a note for each tooth: status,
        existing restorations, findings, possible findings to discuss with your dentist, treatment options, and how
        soon anything needs attention. The short summary lists key concerns, what can wait, and questions to take
        back to your own dentist.{" "}
        <Link href="/sample" className="text-foreground underline underline-offset-2">
          Read the written sample report.
        </Link>
      </p>

      {process.env.NODE_ENV === "development" && !filled ? (
        <p className="mt-4 inline-flex rounded-md border border-dashed border-primary/40 bg-muted px-3 py-1.5 text-sm font-semibold text-primary">
          Sample — findings coming soon
        </p>
      ) : null}

      <div className="mt-8 border-l-2 border-primary pl-5 text-sm leading-relaxed">
        <p className="font-semibold text-foreground">An in-person clinical exam is always necessary.</p>
        <p className="mt-1 text-muted-foreground">
          This is an educational sample of the report format. It is not a diagnosis, it does not establish a
          dentist–patient relationship, and it does not replace an examination by a licensed dentist. The numbers on
          the film are a numbering overlay.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Tooth numbering system" className="inline-flex border border-border">
          <NumberingButton
            pressed={system === "universal"}
            onClick={() => setSystem("universal")}
          >
            Universal 1–32
          </NumberingButton>
          <NumberingButton pressed={system === "fdi"} onClick={() => setSystem("fdi")}>
            FDI
          </NumberingButton>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          {system === "universal"
            ? "Universal numbering runs 1–32 and is the default in the United States."
            : "FDI is the two-digit system used in much of Canada, the UK, Europe, Australia, and New Zealand."}
        </p>
      </div>

      <div className="mt-5 grid min-w-0 items-start gap-6 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <FilmStage
            system={system}
            selection={selection}
            onSelectTooth={(universal) => setSelection({ kind: "tooth", universal })}
            onSelectRestoration={(id) => setSelection({ kind: "restoration", id })}
            visibleRestorations={visibleRestorations}
          />
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Image: “{sampleReport.radiograph.credit.title}” by {sampleReport.radiograph.credit.author},{" "}
            <a
              href={sampleReport.radiograph.credit.sourceUrl}
              className="underline underline-offset-2"
            >
              Wikimedia Commons
            </a>
            . {sampleReport.radiograph.credit.license}. {sampleReport.radiograph.credit.licenseNote}
          </p>
        </div>

        <div className="min-w-0 lg:col-span-2">
          {selectedTooth ? (
            <ToothDetail
              system={system}
              toothRecord={selectedTooth}
              restoration={selectedRestorationMarker}
            />
          ) : selectedRestorationMarker ? (
            <div className="border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-sm font-semibold text-primary">Restoration</p>
              <h3 className="mt-1 text-2xl">{selectedRestorationMarker.label}</h3>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold">Tooth by tooth</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {sampleReport.teeth.map((item) => {
            const active = selection.kind === "tooth" && selection.universal === item.universal;
            const written = toothIsWritten(item);
            return (
              <button
                key={item.universal}
                type="button"
                aria-pressed={active}
                onClick={() => setSelection({ kind: "tooth", universal: item.universal })}
                className={cn(
                  "h-9 min-w-9 border px-2 text-sm font-medium tabular-nums",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/40",
                  written && !active && "border-primary/50",
                )}
              >
                {formatToothNumber(item.universal, system)}
              </button>
            );
          })}
        </div>
      </div>

      {writtenTeeth.length > 0 ? (
        <div className="mt-8 min-w-0 overflow-x-auto border-y border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">Tooth-by-tooth findings that have been written</caption>
            <thead className="border-b border-border text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Tooth</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Restorations</th>
                <th className="px-4 py-3 font-semibold">Findings</th>
                <th className="px-4 py-3 font-semibold">Possible findings to discuss with your dentist</th>
                <th className="px-4 py-3 font-semibold">Options</th>
                <th className="px-4 py-3 font-semibold">Urgency</th>
              </tr>
            </thead>
            <tbody>
              {writtenTeeth.map((item) => (
                <tr key={item.universal} className="border-b border-border align-top last:border-0">
                  <th className="px-4 py-3 font-semibold" scope="row">
                    <button
                      type="button"
                      className="underline-offset-2 hover:underline"
                      onClick={() => setSelection({ kind: "tooth", universal: item.universal })}
                    >
                      {formatToothNumber(item.universal, system)}
                    </button>
                  </th>
                  <td className="px-4 py-3">{shown(item.status ? statusLabels[item.status] : "")}</td>
                  <td className="px-4 py-3">{shown(item.restorations)}</td>
                  <td className="px-4 py-3">{shown(item.findings)}</td>
                  <td className="px-4 py-3">{shown(item.discuss)}</td>
                  <td className="px-4 py-3">{shown(item.options)}</td>
                  <td className="px-4 py-3">{item.urgency ? <UrgencyTag urgency={item.urgency} /> : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <Summary />
    </div>
  );
}

function FilmStage({
  system,
  selection,
  onSelectTooth,
  onSelectRestoration,
  visibleRestorations,
  compact = false,
}: {
  system: NumberingSystem;
  selection: Selection;
  onSelectTooth: (universal: number) => void;
  onSelectRestoration: (id: string) => void;
  visibleRestorations: RestorationMarker[];
  compact?: boolean;
}) {
  return (
    <div
      className={
        compact
          ? "relative"
          : "w-full min-w-0 overflow-x-auto overscroll-x-contain border border-border bg-zinc-950"
      }
    >
      <div className={compact ? "relative" : "relative min-w-[40rem]"}>
        <Image
          src={sampleReport.radiograph.src}
          alt="Sample panoramic radiograph with a tooth-numbering overlay. The numbers are not a diagnosis."
          width={sampleReport.radiograph.width}
          height={sampleReport.radiograph.height}
          className="block h-auto w-full"
          loading="eager"
          sizes={compact ? "640px" : "(min-width: 1024px) 720px, 100vw"}
        />
        {sampleReport.teeth.map((item) => {
          const active = selection.kind === "tooth" && selection.universal === item.universal;
          return (
            <button
              key={item.universal}
              type="button"
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              aria-pressed={active}
              aria-label={`Tooth ${formatToothNumber(item.universal, system)}`}
              onClick={() => onSelectTooth(item.universal)}
              className={cn(
                "absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/90 bg-zinc-950/80 font-semibold text-white",
                compact ? "size-5 text-[9px]" : "size-6 text-[10px]",
                active && "z-20 border-white bg-primary ring-2 ring-white",
                active && (compact ? "size-6" : "size-8 text-[11px]"),
              )}
            >
              {formatToothNumber(item.universal, system)}
            </button>
          );
        })}
        {visibleRestorations.map((marker) => {
          const active = selection.kind === "restoration" && selection.id === marker.id;
          return (
            <button
              key={marker.id}
              type="button"
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              aria-pressed={active}
              aria-label={marker.label}
              onClick={() => onSelectRestoration(marker.id)}
              className={cn(
                "absolute z-10 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-white bg-amber-100",
                compact ? "size-2.5" : "size-3.5",
                active && "z-20 ring-2 ring-white",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

function ToothDetail({
  system,
  toothRecord,
  restoration,
  compact = false,
}: {
  system: NumberingSystem;
  toothRecord: ToothFindings | undefined;
  restoration: RestorationMarker | undefined;
  compact?: boolean;
}) {
  if (!toothRecord) return null;
  const number = formatToothNumber(toothRecord.universal, system);
  const rows = [
    ["Status", toothRecord.status ? statusLabels[toothRecord.status] : ""],
    ["Existing restorations", toothRecord.restorations],
    ["Findings", toothRecord.findings],
    ["Possible findings to discuss with your dentist", toothRecord.discuss],
    ["Possible treatment options", toothRecord.options],
    ["Urgency", toothRecord.urgency ? urgencyLabels[toothRecord.urgency] : ""],
  ] as const;
  const written = rows.filter(([, value]) => fieldIsWritten(value));

  return (
    <div className={compact ? "" : "border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"}>
      <p className="text-sm font-semibold text-primary">
        {system === "fdi" ? "FDI" : "Universal"} {number}
      </p>
      <h3 className={compact ? "mt-1 text-lg" : "mt-1 text-2xl"}>Tooth {number}</h3>
      {restoration ? <p className="mt-2 text-sm font-medium">{restoration.label}</p> : null}
      {written.length > 0 ? (
        <dl className="mt-4 space-y-3">
          {written.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</dt>
              <dd className="mt-1">
                {label === "Urgency" && toothRecord.urgency ? (
                  <UrgencyTag urgency={toothRecord.urgency} />
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="mt-4">
          <p className="text-sm leading-relaxed text-muted-foreground">Not recorded yet.</p>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            {rows.map(([label]) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Summary() {
  const blocks = [
    ["Key concerns", sampleReport.summary.keyConcerns],
    ["What can wait", sampleReport.summary.canWait],
    ["Questions to ask your dentist", sampleReport.summary.questions],
  ] as const;
  const written = blocks.filter(([, value]) => fieldIsWritten(value));

  return (
    <div className="mt-8">
      <h3 className="text-2xl">Summary</h3>
      {written.length > 0 ? (
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {written.map(([label, value]) => (
            <div key={label} className="border-t border-border pt-4">
              <p className="text-sm font-semibold text-primary">{label}</p>
              <p className="mt-2 leading-relaxed">{value}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Key concerns, what can wait, and questions to ask your dentist will be listed here once they are written.
        </p>
      )}
    </div>
  );
}

function UrgencyTag({ urgency }: { urgency: Exclude<ToothFindings["urgency"], ""> }) {
  const tone = {
    urgent: "bg-red-950/10 text-red-900",
    soon: "bg-amber-950/10 text-amber-950",
    monitor: "bg-primary/10 text-primary",
    optional: "bg-muted text-muted-foreground",
  }[urgency];
  return (
    <span className={cn("inline-flex rounded-md px-2 py-0.5 text-sm font-semibold", tone)}>
      {urgencyLabels[urgency]}
    </span>
  );
}

function NumberingButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "h-9 px-3 text-sm font-medium tracking-[-0.01em]",
        pressed ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function shown(value: string) {
  return fieldIsWritten(value) ? value : "—";
}
