import { practiceReputation, practiceReviews, reviewName, reviewQuote } from "@/data/testimonials";

export function PracticeReviews() {
  return (
    <div>
      <h2 className="max-w-2xl text-3xl leading-tight md:text-4xl">{practiceReputation.summary}</h2>
      <p className="mt-4 max-w-2xl text-lg">{practiceReputation.praise}</p>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{practiceReputation.attribution}</p>

      <ul className="mt-12 grid border-t border-border md:grid-cols-3">
        {practiceReviews.map((review, index) => {
          const quote = reviewQuote(review);
          const name = reviewName(review);
          return (
            <li key={review.id} className={index > 0 ? "border-t border-border md:border-t-0 md:border-l" : ""}>
              {quote ? (
                <figure className="flex h-full flex-col py-8 md:px-6 md:first:pl-0">
                  <blockquote className="font-heading text-xl leading-snug font-medium tracking-[-0.03em] text-foreground">“{quote}”</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="block font-semibold">
                      {name || "TODO: first name and last initial"}
                    </span>
                    <span className="mt-1 block text-muted-foreground">{practiceReputation.quoteLabel}</span>
                  </figcaption>
                </figure>
              ) : (
                <figure className="flex h-full flex-col py-8 md:px-6">
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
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
