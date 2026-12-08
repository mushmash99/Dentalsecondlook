"use client";

import { useEffect } from "react";
import type { TrackedPage } from "@/config/site";

export function TrackView({ page }: { page: TrackedPage }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page, event: "view" }),
        keepalive: true,
      });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [page]);

  return null;
}
