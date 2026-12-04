import { practiceReputation, practiceReviews, reviewName, reviewQuote } from "@/data/testimonials";

export function PracticeReviews() {
  return (
    <div>
      <h2 className="max-w-2xl text-3xl leading-tight md:text-4xl">{practiceReputation.summary}</h2>
      <p className="mt-4 max-w-2xl text-lg">{practiceReputation.praise}</p>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{practiceReputation.attribution}</p>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {practiceReviews.map((review, index) => {
          const quote = reviewQuote(review);
          const name = reviewName(review);
          return (
            <li key={review.id}>
              {quote ? (
                <figure className="flex h-full flex-col rounded-xl border border-border bg-card p-6">
                  <blockquote className="font-heading text-xl leading-snug text-foreground">“{quote}”</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="block font-semibold">
                      {name || "TODO: first name and last initial"}
                    </span>
                    <span className="mt-1 block text-muted-foreground">{practiceReputation.quoteLabel}</span>
                  </figcaption>
                </figure>
              ) : (
                <figure className="flex h-full flex-col rounded-xl border border-dashed border-primary/40 bg-muted/50 p-6">
                  <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    TODO · Quote slot {index + 1}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    TODO: a real review quote goes here. First name and last initial only. This slot stays empty until
                    a quote from the clinical practice is added.
                  </p>
                  <figcaption className="mt-6 text-sm">
                    <span className="block font-semibold">TODO: First name L.</span>
                    <span className="mt-1 block text-muted-foreground">{practiceReputation.quoteLabel}</span>
                  </figcaption>
                </figure>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
