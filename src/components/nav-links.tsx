"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { offerList } from "@/config/site";
import { cn } from "cn";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Site" className="flex flex-wrap gap-x-5 gap-y-2">
      {[...offerList.map((offer) => ({ href: offer.path, label: offer.navLabel })), { href: "/prices", label: "Prices" }].map(
        (item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "text-[0.82rem] font-medium tracking-[-0.01em]",
                active
                  ? "text-foreground underline decoration-primary decoration-1 underline-offset-[6px]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        },
      )}
    </nav>
  );
}
