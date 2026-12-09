import Link from "next/link";
import { brand, disclaimer, founder, markets } from "@/config/site";

const paragraphs = [
  disclaimer.audience,
  disclaimer.service,
  disclaimer.limits,
  disclaimer.process,
  disclaimer.savings,
  disclaimer.privacy,
  disclaimer.prices,
];

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14 pb-28 md:pb-16">
        <div className="flex flex-col gap-3 border-b border-white/20 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-heading text-3xl font-normal tracking-[-0.03em]">{brand.name}</p>
            <p className="mt-2 text-[0.72rem] font-semibold tracking-[0.18em] text-[#e8d7b0] uppercase">
              Independent dental review
            </p>
          </div>
          <p className="max-w-md text-sm text-white/80">
            {founder.fullName}. For patients in {markets}.
          </p>
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white">{disclaimer.opinion}</p>
        <div className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-white/75">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-8 text-sm">
          <Link href="/privacy" className="font-medium text-white underline decoration-[#e8d7b0] underline-offset-4">
            Privacy note
          </Link>
        </p>
      </div>
    </footer>
  );
}
