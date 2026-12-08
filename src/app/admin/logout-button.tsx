"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <Button
      type="button"
      variant="outline"
      disabled={pending}
      className="h-10 px-4"
      onClick={async () => {
        setPending(true);
        await fetch("/api/admin/logout", { method: "POST" });
        router.refresh();
        setPending(false);
      }}
    >
      Log out
    </Button>
  );
}
