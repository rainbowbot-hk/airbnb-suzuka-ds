import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Callout.css";

export type CalloutVariant = "highlight" | "subtle";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** highlight = white bordered card with diamond icon; subtle = light gray info box */
  variant?: CalloutVariant;
  title: string;
  description?: string;
  showDiamond?: boolean;
}

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { variant = "highlight", title, description, showDiamond = variant === "highlight", className, ...rest },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${variant}`, className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      <div className="ds-callout__content">
        <p className="ds-callout__title">{title}</p>
        {description ? <p className="ds-callout__description">{description}</p> : null}
      </div>
      {showDiamond ? (
        <span className="ds-callout__icon" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
            <path
              d="M8.5 6H23.5L29 13L16 27L3 13L8.5 6Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path d="M3 13H29" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16 6L12 13L16 27L20 13L16 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </span>
      ) : null}
    </div>
  );
});
