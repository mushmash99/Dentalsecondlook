"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { offerList } from "@/config/site";
import { cn } from "cn";

const links = [
  ...offerList.map((offer) => ({ href: offer.path, label: offer.navLabel })),
  { href: "/sample", label: "Sample" },
  { href: "/prices", label: "Prices" },
];

export function NavLinks() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="border border-border px-3 py-1.5 text-sm font-medium md:hidden"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="site-menu"
        aria-label="Site"
        className={cn(
          "absolute top-full right-0 left-0 border-b border-border bg-background px-5 py-3 md:static md:flex md:gap-x-5 md:border-0 md:bg-transparent md:p-0",
          open ? "block" : "hidden md:flex",
        )}
      >
        {links.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "block py-2 text-sm font-medium tracking-[-0.01em] md:py-0 md:text-[0.82rem]",
                active
                  ? "text-foreground underline decoration-primary decoration-1 underline-offset-[6px]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
