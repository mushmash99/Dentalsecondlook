"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";
import { EmphasizedPrice } from "@/components/emphasized-price";
import { buttonVariants } from "@/components/ui/button";
import type { TrackedPage } from "@/config/site";

export function ReviewCta({
  page,
  href,
  children,
  className,
  variant = "default",
}: {
  page: TrackedPage;
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline";
}) {
  return (
    <a
      href={href}
      className={cn(buttonVariants({ variant, className: className ?? "h-12 px-6 text-base" }))}
      onClick={() => {
        void fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page, event: "cta_click" }),
          keepalive: true,
        });
      }}
    >
      {children}
    </a>
  );
}

export function MobileReserveBar({
  page,
  href,
  price,
  note,
  action = "Review my full treatment plan,",
}: {
  page: TrackedPage;
  href: string;
  price: string;
  note: string;
  action?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 520);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-3">
        <div className="min-w-0">
          <EmphasizedPrice amount={price} className="text-[1.75rem]" />
          <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        </div>
        <ReviewCta page={page} href={href} className="h-auto min-h-11 w-full min-w-0 whitespace-normal px-4 py-2 text-center text-sm">
          <span className="min-w-0 text-balance">
            {action} <EmphasizedPrice amount={price} onPrimary className="text-lg" />
          </span>
        </ReviewCta>
      </div>
    </div>
  );
}
