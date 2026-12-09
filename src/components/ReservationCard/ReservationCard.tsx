import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Button } from "../Button/Button";
import "./ReservationCard.css";

export interface PriceLineItem {
  label: string;
  amount: string;
  isDiscount?: boolean;
}

export interface ReservationCardProps extends HTMLAttributes<HTMLDivElement> {
  mode?: "booking" | "confirmation";
  originalPrice?: string;
  nightlyPrice?: string;
  rating: string;
  reviewCount: number;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  hotelCategory?: string;
  hotelTitle?: string;
  imageSrc?: string;
  lineItems: PriceLineItem[];
  totalLabel: string;
  totalAmount: string;
  ctaLabel?: string;
  onReserve?: () => void;
}

export const ReservationCard = forwardRef<HTMLDivElement, ReservationCardProps>(
  function ReservationCard(
    {
      mode = "booking",
      originalPrice,
      nightlyPrice,
      rating,
      reviewCount,
      checkIn = "4/2/2026",
      checkOut = "4/6/2026",
      guests = "2 guests",
      hotelCategory = "Boutique hotel · Suzuka",
      hotelTitle = "Suzuka Circuit View Hotel",
      imageSrc,
      lineItems,
      totalLabel,
      totalAmount,
      ctaLabel = "Reserve",
      onReserve,
      className,
      ...rest
    },
    ref,
  ) {
    const classes = ["ds-reservation-card", `ds-reservation-card--${mode}`, className]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={classes} data-testid="ds-reservation-card" {...rest}>
        {mode === "booking" ? (
          <>
            <div className="ds-reservation-card__top">
              <div className="ds-reservation-card__price-group">
                {originalPrice ? (
                  <span className="ds-reservation-card__strike">{originalPrice}</span>
                ) : null}
                <span className="ds-reservation-card__nightly">{nightlyPrice}</span>
                <span className="ds-reservation-card__unit">night</span>
              </div>
              <div className="ds-reservation-card__rating">
                <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                  <path d="M8 1.2L10.1 5.4L14.8 6.1L11.4 9.4L12.2 14.1L8 11.9L3.8 14.1L4.6 9.4L1.2 6.1L5.9 5.4L8 1.2Z" />
                </svg>
                <span className="ds-reservation-card__score">{rating}</span>
                <span className="ds-reservation-card__reviews">· {reviewCount} reviews</span>
              </div>
            </div>

            <div className="ds-reservation-card__dates-box">
              <div className="ds-reservation-card__dates-row">
                <div className="ds-reservation-card__cell">
                  <span className="ds-reservation-card__cell-label">CHECK-IN</span>
                  <span className="ds-reservation-card__cell-val">{checkIn}</span>
                </div>
                <div className="ds-reservation-card__cell ds-reservation-card__cell--right">
                  <span className="ds-reservation-card__cell-label">CHECKOUT</span>
                  <span className="ds-reservation-card__cell-val">{checkOut}</span>
                </div>
              </div>
              <div className="ds-reservation-card__guests">
                <span className="ds-reservation-card__cell-label">GUESTS</span>
                <span className="ds-reservation-card__cell-val">{guests}</span>
              </div>
            </div>

            <div className="ds-reservation-card__cta">
              <Button variant="primary" size="l" fullWidth onClick={onReserve}>
                {ctaLabel}
              </Button>
            </div>

            <p className="ds-reservation-card__note">You won&apos;t be charged yet</p>
          </>
        ) : (
          <>
            <div className="ds-reservation-card__hotel-head">
              {imageSrc ? (
                <img className="ds-reservation-card__thumb" src={imageSrc} alt={hotelTitle} />
              ) : (
                <div className="ds-reservation-card__thumb" aria-hidden="true" />
              )}
              <div className="ds-reservation-card__hotel-meta">
                <span className="ds-reservation-card__cat">{hotelCategory}</span>
                <p className="ds-reservation-card__hotel-title">{hotelTitle}</p>
                <div className="ds-reservation-card__rating">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                    <path d="M8 1.2L10.1 5.4L14.8 6.1L11.4 9.4L12.2 14.1L8 11.9L3.8 14.1L4.6 9.4L1.2 6.1L5.9 5.4L8 1.2Z" />
                  </svg>
                  <span className="ds-reservation-card__score">{rating}</span>
                  <span className="ds-reservation-card__reviews">({reviewCount} reviews) · Superhost</span>
                </div>
              </div>
            </div>

            <div className="ds-reservation-card__divider" />
            <p className="ds-reservation-card__protect">
              Your booking is protected by <strong className="ds-reservation-card__air">air</strong>
              <strong>cover</strong>
            </p>
            <div className="ds-reservation-card__divider" />
            <p className="ds-reservation-card__section-title">Price details</p>
          </>
        )}

        <div className="ds-reservation-card__lines">
          {lineItems.map((item) => (
            <div key={item.label} className="ds-reservation-card__line">
              <span className="ds-reservation-card__line-label">{item.label}</span>
              <span
                className={[
                  "ds-reservation-card__line-amount",
                  item.isDiscount && "ds-reservation-card__line-amount--discount",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {item.amount}
              </span>
            </div>
          ))}
        </div>

        <div className="ds-reservation-card__divider" />

        <div className="ds-reservation-card__total">
          <span>{totalLabel}</span>
          <span>{totalAmount}</span>
        </div>
      </div>
    );
  },
);
