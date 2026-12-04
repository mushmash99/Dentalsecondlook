import Link from "next/link";
import { Suspense } from "react";
import { brand, offerList } from "@/config/site";
import { NavLinks } from "@/components/nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-end sm:justify-between">
        <Link href="/" className="group">
          <span className="block font-heading text-[1.45rem] leading-none font-medium tracking-[-0.045em]">
            {brand.name}
          </span>
          <span className="mt-1.5 block text-[0.68rem] font-semibold tracking-[0.18em] text-primary uppercase">
            Dentist-reviewed plan reviews
          </span>
        </Link>
        <Suspense fallback={<NavFallback />}>
          <NavLinks />
        </Suspense>
      </div>
    </header>
  );
}

function NavFallback() {
  return (
    <nav aria-label="Site" className="flex flex-wrap gap-x-5 gap-y-2">
      {offerList.map((offer) => (
        <a key={offer.path} href={offer.path} className="text-sm font-medium text-muted-foreground">
          {offer.navLabel}
        </a>
      ))}
      <a href="/prices" className="text-sm font-medium text-muted-foreground">
        Prices
      </a>
    </nav>
  );
}
