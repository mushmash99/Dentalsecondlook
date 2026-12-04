import Link from "next/link";
import { Suspense } from "react";
import { brand, offerList } from "@/config/site";
import { NavLinks } from "@/components/nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary font-heading text-lg text-primary-foreground">
            F
          </span>
          <span>
            <span className="block font-heading text-lg leading-none tracking-tight">{brand.name}</span>
            <span className="mt-1 block text-xs text-muted-foreground">Dentist-reviewed plan reviews</span>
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
    <nav aria-label="Offers" className="flex flex-wrap gap-x-5 gap-y-2">
      {offerList.map((offer) => (
        <a key={offer.path} href={offer.path} className="text-sm font-semibold text-muted-foreground">
          {offer.navLabel}
        </a>
      ))}
    </nav>
  );
}
