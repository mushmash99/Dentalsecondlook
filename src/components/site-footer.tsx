import Link from "next/link";
import { brand, disclaimer, founder, markets } from "@/config/site";

const paragraphs = [
  disclaimer.audience,
  disclaimer.service,
  disclaimer.clinical,
  disclaimer.limits,
  disclaimer.process,
  disclaimer.savings,
  disclaimer.privacy,
  disclaimer.prices,
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-12 pb-28 md:pb-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-heading text-xl">{brand.name}</p>
          <p className="text-sm text-muted-foreground">
            {founder.fullName}. For patients in {markets}.
          </p>
        </div>
        <div className="mt-8 max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-8 text-sm">
          <Link href="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
            Privacy note
          </Link>
        </p>
      </div>
    </footer>
  );
}
