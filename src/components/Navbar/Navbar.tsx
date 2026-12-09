import { forwardRef } from "react";
import type { FormEvent, HTMLAttributes } from "react";
import "./Navbar.css";

export type NavbarMode = "header" | "hero-search";

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  mode?: NavbarMode;
  showMiniSearch?: boolean;
  location?: string;
  dates?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  homeHref?: string;
  onLogoClick?: () => void;
  onSearchClick?: () => void;
  onLocationChange?: (value: string) => void;
  onSearch?: (query: string) => void;
}

export const Navbar = forwardRef<HTMLElement, NavbarProps>(function Navbar(
  {
    mode = "header",
    showMiniSearch = false,
    location = "Suzuka",
    dates = "Apr 2 – 6",
    checkIn = "Apr 2",
    checkOut = "Apr 6",
    guests = "2 guests",
    homeHref = "/",
    onLogoClick,
    onSearchClick,
    onLocationChange,
    onSearch,
    className,
    ...rest
  },
  ref,
) {
  if (mode === "hero-search") {
    const handleSubmit = (e: FormEvent) => {
      e.preventDefault();
      onSearch?.(location);
    };
    return (
      <section
        ref={ref}
        className={["ds-hero-search-wrap", className].filter(Boolean).join(" ")}
        data-testid="ds-navbar"
        {...rest}
      >
        <form className="ds-hero-search" onSubmit={handleSubmit} data-testid="ds-hero-search">
          <label className="ds-hero-search__field ds-hero-search__field--wide">
            <span className="ds-hero-search__label">Where</span>
            <input
              type="text"
              className="ds-hero-search__input"
              value={location}
              placeholder="Search Suzuka, Nagoya..."
              onChange={(e) => onLocationChange?.(e.target.value)}
            />
          </label>
          <span className="ds-hero-search__divider" aria-hidden="true" />
          <div className="ds-hero-search__field">
            <span className="ds-hero-search__label">Check-in</span>
            <span className="ds-hero-search__value">{checkIn}</span>
          </div>
          <span className="ds-hero-search__divider" aria-hidden="true" />
          <div className="ds-hero-search__field">
            <span className="ds-hero-search__label">Check-out</span>
            <span className="ds-hero-search__value">{checkOut}</span>
          </div>
          <span className="ds-hero-search__divider" aria-hidden="true" />
          <div className="ds-hero-search__field">
            <span className="ds-hero-search__label">Who</span>
            <span className="ds-hero-search__value">{guests}</span>
          </div>
          <button type="submit" className="ds-hero-search__submit" aria-label="Search stays">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="2.2" />
              <path d="M13.5 13.5L17.5 17.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </form>
      </section>
    );
  }

  return (
    <header
      ref={ref}
      className={["ds-navbar", className].filter(Boolean).join(" ")}
      data-testid="ds-navbar"
      {...rest}
    >
      <div className="ds-navbar__inner">
        <a
          href={homeHref}
          className="ds-navbar__brand"
          onClick={(e) => {
            if (onLogoClick) {
              e.preventDefault();
              onLogoClick();
            }
          }}
        >
          <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
            <path d="M16 1C13.2 1 11 3.3 9.7 6.3L4.2 18.8C2.9 21.8 3.2 25.1 5.3 27.3C7.2 29.3 10.2 30 12.9 28.8C14.1 28.3 15.1 27.4 16 26.3C16.9 27.4 17.9 28.3 19.1 28.8C21.8 30 24.8 29.3 26.7 27.3C28.8 25.1 29.1 21.8 27.8 18.8L22.3 6.3C21 3.3 18.8 1 16 1ZM16 22.8C14.3 20.6 13.4 18.7 13.4 17.1C13.4 15.6 14.5 14.5 16 14.5C17.5 14.5 18.6 15.6 18.6 17.1C18.6 18.7 17.7 20.6 16 22.8ZM25.1 25.7C23.8 27.1 21.7 27.5 20 26.7C18.9 26.2 18 25.4 17.2 24.4C19.4 21.7 20.8 19.3 20.8 17.1C20.8 14.4 18.7 12.3 16 12.3C13.3 12.3 11.2 14.4 11.2 17.1C11.2 19.3 12.6 21.7 14.8 24.4C14 25.4 13.1 26.2 12 26.7C10.3 27.5 8.2 27.1 6.9 25.7C5.4 24.1 5.2 21.7 6.2 19.6L11.7 7.2C12.7 4.9 14.3 3.2 16 3.2C17.7 3.2 19.3 4.9 20.3 7.2L25.8 19.6C26.8 21.7 26.6 24.1 25.1 25.7Z" />
          </svg>
          <span className="ds-navbar__brand-text">airbnb</span>
        </a>

        {showMiniSearch ? (
          <button
            type="button"
            className="ds-navbar__mini-search"
            onClick={onSearchClick}
            data-testid="ds-navbar-search"
          >
            <span className="ds-navbar__mini-item">{location}</span>
            <span className="ds-navbar__mini-sep" aria-hidden="true" />
            <span className="ds-navbar__mini-item">{dates}</span>
            <span className="ds-navbar__mini-sep" aria-hidden="true" />
            <span className="ds-navbar__mini-item ds-navbar__mini-item--muted">{guests}</span>
            <span className="ds-navbar__search-badge" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="2" />
                <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </button>
        ) : null}

        <div className="ds-navbar__actions">
          <span className="ds-navbar__host">Become a Host</span>
          <span className="ds-navbar__user-pill" aria-label="Account menu">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M2 4H14M2 8H14M2 12H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="ds-navbar__avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20C4 16.5 7.5 14 12 14C16.5 14 20 16.5 20 20" />
              </svg>
            </span>
          </span>
        </div>
      </div>
    </header>
  );
});
