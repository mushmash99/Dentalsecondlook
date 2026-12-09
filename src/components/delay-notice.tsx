"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { delayNotice } from "@/config/site";

const storageKey = "dsl-delay-notice";

function isAdminPath(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export function DelayNotice() {
  const pathname = usePathname();
  const publicPage = !isAdminPath(pathname);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const close = useCallback(() => {
    setOpen(false);
    const previous = previouslyFocused.current;
    previouslyFocused.current = null;
    previous?.focus();
  }, []);

  useEffect(() => {
    if (!delayNotice.enabled || !publicPage) return;
    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(storageKey)) return;
        sessionStorage.setItem(storageKey, "shown");
      } catch {
        return;
      }
      previouslyFocused.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    }, delayNotice.delayMs);

    return () => window.clearTimeout(timer);
  }, [publicPage]);

  const shown = open && publicPage;

  useEffect(() => {
    if (publicPage || !open) return;
    const previous = previouslyFocused.current;
    previouslyFocused.current = null;
    previous?.focus();
  }, [publicPage, open]);

  useEffect(() => {
    if (!shown) return;
    const dialog = dialogRef.current;
    dialog?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const items = [...dialog.querySelectorAll<HTMLElement>("button, [href], input, select, textarea")];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [shown, close]);

  if (!shown) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[oklch(0.24_0.045_262/0.46)] p-4"
      onClick={close}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative w-full max-w-md border border-border bg-card px-6 pt-6 pb-6 shadow-[0_16px_40px_rgba(18,32,58,0.16)] outline-none sm:px-8 sm:pt-8"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="absolute inset-x-0 top-0 h-0.5 bg-gold" aria-hidden="true" />
        <button
          type="button"
          className="absolute top-2 right-2 flex size-11 items-center justify-center text-muted-foreground hover:text-foreground"
          aria-label="Close"
          onClick={close}
        >
          <CloseIcon />
        </button>
        <p id={titleId} className="pr-8 text-base leading-relaxed text-foreground">
          {delayNotice.text}
        </p>
        <button
          type="button"
          className="mt-6 inline-flex h-12 w-full items-center justify-center bg-primary px-6 text-sm font-medium text-primary-foreground sm:w-auto"
          onClick={close}
        >
          OK, got it
        </button>
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <path d="M3.2 3.2 12.8 12.8M12.8 3.2 3.2 12.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
