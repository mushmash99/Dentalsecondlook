import type { ReactNode } from "react";
import { SampleReport } from "@/components/sample-report";

/** Laptop preview is a fixed 880×332.75 layout: 44px header plus a 528×288.75 film. */
const LAPTOP_ASPECT = "880 / 332.75";
/** Phone preview is 400px wide: header, full-width film, and a 176px findings chart. */
const PHONE_ASPECT = "400 / 439.75";

export function ProductShot({ withPhone = false }: { withPhone?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="rounded-[1.1rem] border border-[#d9d3c8] bg-[#ece7df] p-2 pb-0 shadow-[0_16px_40px_rgba(18,32,58,0.12)]">
        <Screen aspect={LAPTOP_ASPECT}>
          <SampleReport preview />
        </Screen>
        <div className="flex h-3 items-center justify-center">
          <span className="h-1 w-8 rounded-full bg-[#cfc8bc]" />
        </div>
      </div>
      <div className="mx-auto h-1.5 w-24 bg-[#ddd7cd]" />
      <div className="mx-auto h-1.5 w-36 rounded-b-sm bg-[#cfc8bc]" />

      {withPhone ? (
        <div className="absolute right-1 -bottom-1 w-[6.25rem] rounded-[0.95rem] border border-[#d9d3c8] bg-[#ece7df] p-1 shadow-[0_12px_28px_rgba(18,32,58,0.18)] sm:right-0 sm:w-[7.4rem]">
          <Screen aspect={PHONE_ASPECT} rounded>
            <SampleReport preview="phone" />
          </Screen>
        </div>
      ) : null}
    </div>
  );
}

function Screen({
  aspect,
  rounded = false,
  children,
}: {
  aspect: string;
  rounded?: boolean;
  children: ReactNode;
}) {
  const canvas = Number(aspect.split("/")[0]);

  return (
    <div
      className={`@container relative w-full overflow-hidden bg-white ${rounded ? "rounded-[0.7rem]" : ""}`}
      style={{ aspectRatio: aspect }}
    >
      <div
        inert
        className="pointer-events-none absolute top-0 left-0 origin-top-left"
        style={{ width: canvas, transform: `scale(calc(100cqw / ${canvas}px))` }}
      >
        {children}
      </div>
    </div>
  );
}
