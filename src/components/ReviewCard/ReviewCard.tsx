import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./ReviewCard.css";

export interface ReviewMetric {
  label: string;
  score: number;
}

export type ReviewCardMode = "comment" | "scale";

export interface ReviewCardProps extends HTMLAttributes<HTMLElement> {
  mode?: ReviewCardMode;
  author?: string;
  date?: string;
  comment?: string;
  metrics?: ReviewMetric[];
}

export const ReviewCard = forwardRef<HTMLElement, ReviewCardProps>(function ReviewCard(
  {
    mode = "comment",
    author = "Kenji T.",
    date = "April 2025",
    comment = "",
    metrics = [],
    className,
    ...rest
  },
  ref,
) {
  if (mode === "scale") {
    return (
      <section
        ref={ref}
        className={["ds-review-scale", className].filter(Boolean).join(" ")}
        data-testid="ds-review-card"
        {...rest}
      >
        {metrics.map((m) => {
          const pct = Math.max(0, Math.min(100, (m.score / 5) * 100));
          return (
            <div key={m.label} className="ds-review-scale__row">
              <span className="ds-review-scale__label">{m.label}</span>
              <div className="ds-review-scale__bar-wrap">
                <div className="ds-review-scale__track">
                  <div className="ds-review-scale__fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="ds-review-scale__score">{m.score.toFixed(1)}</span>
              </div>
            </div>
          );
        })}
      </section>
    );
  }

  const initial = author.trim().charAt(0).toUpperCase() || "G";

  return (
    <article
      ref={ref}
      className={["ds-review-card", className].filter(Boolean).join(" ")}
      data-testid="ds-review-card"
      {...rest}
    >
      <div className="ds-review-card__header">
        <span className="ds-review-card__avatar" aria-hidden="true">
          {initial}
        </span>
        <div className="ds-review-card__meta">
          <p className="ds-review-card__author">{author}</p>
          <p className="ds-review-card__date">{date}</p>
        </div>
      </div>
      <p className="ds-review-card__body">{comment}</p>
    </article>
  );
});
