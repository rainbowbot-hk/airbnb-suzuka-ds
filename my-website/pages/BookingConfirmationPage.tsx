import { imageUrl } from "@/assets/images";
import { Navbar } from "@/components/Navbar";
import { Callout } from "@/components/Callout";
import { Button } from "@/components/Button";
import { ReservationCard } from "@/components/ReservationCard";
import { Link } from "@/components/Link";
import "./BookingConfirmationPage.css";

const PRICE_LINES = [
  { label: "$420 x 4 nights", amount: "$1,680" },
  { label: "Race weekend discount", amount: "-$260", isDiscount: true },
  { label: "Cleaning & service fee", amount: "$100" },
  { label: "City tax", amount: "$0" },
];

const ITINERARY_ROWS = [
  { label: "Hotel", value: "Suzuka Circuit View Hotel — Shiroko Station" },
  { label: "Dates", value: "Apr 2 – Apr 6, 2026 (4 nights · Japanese GP)" },
  { label: "Check-in / Check-out", value: "Check-in 3:00 PM · Checkout 11:00 AM" },
  { label: "Guests", value: "2 adults" },
];

export default function BookingConfirmationPage() {
  return (
    <div className="page-shell">
      <Navbar showMiniSearch={false} homeHref="/" />

      <main className="page-container confirm-main">
        <div className="confirm-left">
          <span className="confirm-badge" role="status">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
              <path
                d="M3 8.5L6.5 12L13 4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Booking Confirmed</span>
          </span>

          <div className="confirm-header">
            <h1 className="confirm-title">You&apos;re going to Suzuka!</h1>
            <p className="confirm-code">
              Reservation code: F1JP-2026-SZK8 · Confirmation sent to guest@example.com
            </p>
          </div>

          <section className="confirm-itinerary" aria-label="Trip itinerary">
            <h2 className="confirm-itinerary__heading">Your F1 weekend itinerary</h2>
            <div className="confirm-itinerary__rows">
              {ITINERARY_ROWS.map((row) => (
                <div key={row.label} className="confirm-itinerary__row">
                  <span className="confirm-itinerary__label">{row.label}</span>
                  <span className="confirm-itinerary__value">{row.value}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="confirm-callouts">
            <Callout
              variant="highlight"
              title="Free cancellation before Mar 28."
              description="Full refund up to 5 days before check-in."
              showDiamond
            />
            <Callout
              variant="subtle"
              title="Race Day Shuttle Included"
              description="Complimentary hotel shuttle to Suzuka Circuit Main Gate every 10 min (7:00 AM – 6:00 PM)."
              showDiamond={false}
            />
          </div>

          <div className="confirm-actions">
            <Button variant="primary" size="m" onClick={() => window.location.assign("/")}>
              Back to Home
            </Button>
            <Button variant="secondary" size="m" onClick={() => window.location.assign("/listing")}>
              View Hotel
            </Button>
          </div>
        </div>

        <aside className="confirm-right" aria-label="Confirmed price summary">
          <ReservationCard
            mode="confirmation"
            hotelCategory="Boutique hotel · Suzuka"
            hotelTitle="Suzuka Circuit View Hotel"
            imageSrc={imageUrl("suzuka-circuit-suite") ?? ""}
            rating="4.96"
            reviewCount={318}
            lineItems={PRICE_LINES}
            totalLabel="Total (USD)"
            totalAmount="$1,520"
          />
        </aside>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <p className="site-footer__copy">
            © 2026 Airbnb · F1 Japanese Grand Prix Stays · SD3781
          </p>
          <nav className="site-footer__links" aria-label="Footer navigation">
            <Link href="/" size="sm">Privacy</Link>
            <Link href="/" size="sm">Terms</Link>
            <Link href="/" size="sm">Sitemap</Link>
            <Link href="/" size="sm">Support</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
