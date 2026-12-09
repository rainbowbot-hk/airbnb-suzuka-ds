import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./StayCard.css";

export type StayCardVariant = "listing" | "sleep";

export interface StayCardProps extends HTMLAttributes<HTMLElement> {
  variant?: StayCardVariant;
  title: string;
  subtitle: string;
  dates?: string;
  price?: string;
  rating?: string;
  imageSrc: string;
  imageAlt?: string;
  favorited?: boolean;
  onToggleFavorite?: () => void;
  onSelect?: () => void;
  href?: string;
}

export const StayCard = forwardRef<HTMLElement, StayCardProps>(function StayCard(
  {
    variant = "listing",
    title,
    subtitle,
    dates,
    price,
    rating,
    imageSrc,
    imageAlt,
    favorited = false,
    onToggleFavorite,
    onSelect,
    href,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-stay-card", `ds-stay-card--${variant}`, className].filter(Boolean).join(" ");

  if (variant === "sleep") {
    return (
      <article ref={ref} className={classes} data-testid="ds-stay-card" {...rest}>
        <div className="ds-stay-card__media ds-stay-card__media--sleep">
          <img className="ds-stay-card__img" src={imageSrc} alt={imageAlt ?? title} />
        </div>
        <div className="ds-stay-card__body">
          <p className="ds-stay-card__title">{title}</p>
          <p className="ds-stay-card__sub">{subtitle}</p>
        </div>
      </article>
    );
  }

  return (
    <article ref={ref} className={classes} data-testid="ds-stay-card" {...rest}>
      <div className="ds-stay-card__media">
        <a
          href={href ?? "#"}
          className="ds-stay-card__link"
          onClick={(e) => {
            if (onSelect) {
              e.preventDefault();
              onSelect();
            }
          }}
        >
          <img className="ds-stay-card__img" src={imageSrc} alt={imageAlt ?? title} />
        </a>
        {onToggleFavorite ? (
          <button
            type="button"
            className={["ds-stay-card__heart", favorited && "ds-stay-card__heart--active"]
              .filter(Boolean)
              .join(" ")}
            aria-label={favorited ? `Remove ${title} from favorites` : `Save ${title} to favorites`}
            aria-pressed={favorited}
            onClick={onToggleFavorite}
            data-testid="ds-stay-card-heart"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path
                d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        ) : null}
      </div>
      <div className="ds-stay-card__body">
        <div className="ds-stay-card__row">
          <a
            href={href ?? "#"}
            className="ds-stay-card__title-link"
            onClick={(e) => {
              if (onSelect) {
                e.preventDefault();
                onSelect();
              }
            }}
          >
            {title}
          </a>
          {rating ? (
            <span className="ds-stay-card__rating">
              <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                <path d="M8 1.2L10.1 5.4L14.8 6.1L11.4 9.4L12.2 14.1L8 11.9L3.8 14.1L4.6 9.4L1.2 6.1L5.9 5.4L8 1.2Z" />
              </svg>
              <span>{rating}</span>
            </span>
          ) : null}
        </div>
        <p className="ds-stay-card__sub">{subtitle}</p>
        {dates ? <p className="ds-stay-card__dates">{dates}</p> : null}
        {price ? <p className="ds-stay-card__price">{price}</p> : null}
      </div>
    </article>
  );
});
