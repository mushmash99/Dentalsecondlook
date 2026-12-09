import Link from "next/link";
import { Suspense } from "react";
import { brand, offerList } from "@/config/site";
import { NavLinks } from "@/components/nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <Mark />
          <span>
            <span className="block font-heading text-[1.35rem] leading-none font-normal tracking-[-0.03em] sm:text-[1.55rem]">
              {brand.name}
            </span>
            <span className="mt-1 hidden text-[0.62rem] font-semibold tracking-[0.18em] text-gold uppercase sm:block">
              Independent review
            </span>
          </span>
        </Link>
        <Suspense fallback={<NavFallback />}>
          <NavLinks />
        </Suspense>
      </div>
    </header>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 text-primary" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.15" />
      <circle cx="16" cy="7.2" r="1.35" className="fill-gold" />
      <path d="M16 8.6V13.2M6.5 13.2h19" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M6.5 13.2 4.2 19.2h6.6L8.4 13.2M25.5 13.2 23.2 19.2h6.6L27.4 13.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path d="M11 25.2h10" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function NavFallback() {
  return (
    <nav aria-label="Site" className="hidden gap-x-5 md:flex">
      {offerList.map((offer) => (
        <a key={offer.path} href={offer.path} className="text-sm font-medium text-muted-foreground">
          {offer.navLabel}
        </a>
      ))}
      <a href="/sample" className="text-sm font-medium text-muted-foreground">
        Sample
      </a>
      <a href="/prices" className="text-sm font-medium text-muted-foreground">
        Prices
      </a>
    </nav>
  );
}
