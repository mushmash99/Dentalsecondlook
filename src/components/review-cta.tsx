"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { TrackedPage } from "@/config/site";

export function ReviewCta({
  page,
  children,
  className,
  variant = "default",
}: {
  page: TrackedPage;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline";
}) {
  return (
    <Button
      type="button"
      variant={variant}
      className={className ?? "h-12 px-6 text-base"}
      onClick={() => {
        void fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page, event: "cta_click" }),
          keepalive: true,
        });
        document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </Button>
  );
}

export function MobileReserveBar({
  page,
  price,
  note,
  label = "Get my review",
}: {
  page: TrackedPage;
  price: string;
  note: string;
  label?: string;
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
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <div>
          <p className="font-heading text-2xl leading-none tabular-nums">{price}</p>
          <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        </div>
        <ReviewCta page={page} className="h-11 px-4 text-sm">
          {label}
        </ReviewCta>
      </div>
    </div>
  );
}
