import { cn } from "cn";

/** A fee amount set larger and heavier than the surrounding label. */
export function EmphasizedPrice({
  amount,
  className,
  onPrimary = false,
}: {
  amount: string;
  className?: string;
  onPrimary?: boolean;
}) {
  return (
    <span
      className={cn(
        "font-heading leading-none font-semibold tracking-[-0.03em] tabular-nums",
        onPrimary ? "text-primary-foreground" : "text-gold",
        className,
      )}
    >
      {amount}
    </span>
  );
}
