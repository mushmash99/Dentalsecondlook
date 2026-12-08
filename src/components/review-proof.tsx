import { founder } from "@/config/site";

export function ReviewProof() {
  return (
    <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-foreground">
      <span className="inline-flex gap-0.5 text-gold" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} />
        ))}
      </span>
      <span>1,000+ five-star Google reviews from {founder.name}&apos;s practice.</span>
    </p>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 fill-current" aria-hidden="true">
      <path d="M8 1.4 9.7 5.6l4.6.4-3.5 3 .9 4.5L8 11.6 4.3 13.5l.9-4.5L1.7 6l4.6-.4L8 1.4Z" />
    </svg>
  );
}
