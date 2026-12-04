"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { offerList } from "@/config/site";
import { cn } from "cn";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Offers" className="flex flex-wrap gap-x-5 gap-y-2">
      {offerList.map((offer) => {
        const active = pathname === offer.path;
        return (
          <Link
            key={offer.path}
            href={offer.path}
            aria-current={active ? "page" : undefined}
            className={cn(
              "text-[0.82rem] font-medium tracking-[-0.01em]",
              active ? "text-foreground underline decoration-primary decoration-1 underline-offset-[6px]" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {offer.navLabel}
          </Link>
        );
      })}
    </nav>
  );
}
