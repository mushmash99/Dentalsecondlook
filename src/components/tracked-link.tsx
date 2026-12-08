"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import type { TrackedPage } from "@/config/site";

type Props = ComponentProps<typeof Link> & {
  page: TrackedPage;
  detail?: TrackedPage;
};

export function TrackedLink({ page, detail, onClick, ...props }: Props) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        onClick?.(event);
        void fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page, event: "cta_click", detail: detail ?? "" }),
          keepalive: true,
        });
      }}
    />
  );
}
