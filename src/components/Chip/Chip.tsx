import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Whether the filter chip is currently active/selected */
  selected?: boolean;
  children?: ReactNode;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected = false, disabled = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = [
    "ds-chip",
    selected && "ds-chip--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-pressed={selected}
      className={classes}
      data-testid="ds-chip"
      {...rest}
    >
      {children}
    </button>
  );
});
