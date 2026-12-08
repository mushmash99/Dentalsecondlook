"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  googleReviewsUrl,
  reviewCaption,
  type GoogleReview,
} from "@/data/reviews";
import { practiceReputation } from "@/data/testimonials";

const avatarColors = ["#1a73e8", "#188038", "#c5221f", "#9334e6", "#e37400", "#1967d2"];

export function PracticeReviews({ reviews }: { reviews: readonly GoogleReview[] }) {
  return (
    <div className="min-w-0">
      <h2 className="max-w-2xl text-3xl leading-tight md:text-4xl">{practiceReputation.summary}</h2>
      <p className="mt-4 max-w-2xl text-lg">{practiceReputation.praise}</p>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{practiceReputation.attribution}</p>

      <a
        href={googleReviewsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="4.9 out of 5, from 796 Google reviews"
        className="mt-6 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 text-foreground"
      >
        <GoogleMark className="size-5" />
        <span className="text-lg font-semibold tracking-[-0.02em]">4.9</span>
        <Stars className="size-4" />
        <span className="text-sm text-muted-foreground">796 Google reviews</span>
      </a>

      <ul className="mt-8 grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <li key={review.id} className="min-w-0">
            <ReviewCard review={review} color={avatarColors[index % avatarColors.length]} />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{reviewCaption}</p>
    </div>
  );
}

function ReviewCard({ review, color }: { review: GoogleReview; color: string }) {
  return (
    <article className="relative flex h-full min-w-0 flex-col rounded-xl border border-black/10 bg-white p-5 shadow-[0_8px_24px_rgba(22,32,54,0.08)]">
      <GoogleMark className="absolute top-4 right-4 size-4" />
      <div className="flex min-w-0 items-center gap-3 pr-6">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        >
          {review.name.slice(0, 1)}
        </span>
        <p className="min-w-0 font-semibold text-foreground">{review.name}</p>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Stars className="size-3.5" />
        <span className="text-sm text-[#5f6368]">{review.year}</span>
      </div>
      <ReviewText text={review.text} />
    </article>
  );
}

function ReviewText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const moreId = useId();

  useEffect(() => {
    const element = ref.current;
    if (!element || open) return;
    setOverflows(element.scrollHeight > element.clientHeight + 1);
  }, [open, text]);

  return (
    <div className="mt-3 min-w-0">
      <p
        ref={ref}
        id={moreId}
        className={`text-sm leading-relaxed break-words text-foreground ${open ? "" : "line-clamp-6"}`}
      >
        {text}
      </p>
      {overflows || open ? (
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary"
          aria-expanded={open}
          aria-controls={moreId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Less" : "More"}
        </button>
      ) : null}
    </div>
  );
}

function Stars({ className }: { className: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 16 16" className={`${className} fill-[#FBBC04]`}>
          <path d="M8 1.4 9.7 5.6l4.6.4-3.5 3 .9 4.5L8 11.6 4.3 13.5l.9-4.5L1.7 6l4.6-.4L8 1.4Z" />
        </svg>
      ))}
    </span>
  );
}

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.43.35-2.09V7.07H2.18A10 10 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.83z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
