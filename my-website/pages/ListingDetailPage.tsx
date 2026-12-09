import { useState } from "react";
import { imageUrl } from "@/assets/images";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/Button";
import { Callout } from "@/components/Callout";
import { StayCard } from "@/components/StayCard";
import { Chip } from "@/components/Chip";
import { ReservationCard } from "@/components/ReservationCard";
import { ReviewCard } from "@/components/ReviewCard";
import { Link } from "@/components/Link";
import "./ListingDetailPage.css";

const AMENITIES = [
  "Circuit Shuttle",
  "Hinoki Onsen",
  "Fast Wi-Fi",
  "Early Breakfast",
  "Luggage Storage",
  "24h Front Desk",
];

const PRICE_LINES = [
  { label: "$420 x 4 nights", amount: "$1,680" },
  { label: "Race weekend discount", amount: "-$260", isDiscount: true },
  { label: "Cleaning & service fee", amount: "$100" },
  { label: "City tax", amount: "$0" },
];

const RATING_METRICS = [
  { label: "Cleanliness", score: 4.9 },
  { label: "Accuracy", score: 5.0 },
  { label: "Communication", score: 4.9 },
  { label: "Location", score: 5.0 },
  { label: "Check-in", score: 4.9 },
  { label: "Value", score: 4.8 },
];

export default function ListingDetailPage() {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleShare() {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function handleReserve() {
    window.location.assign("/booking");
  }

  function goHome() {
    window.location.assign("/");
  }

  return (
    <div className="page-shell">
      <Navbar
        showMiniSearch
        location="Suzuka"
        dates="Apr 2 – 6"
        guests="2 guests"
        homeHref="/"
        onSearchClick={goHome}
      />

      <main className="page-container detail-main">
        <section className="detail-gallery-section">
          <div className="detail-titlebar">
            <div className="detail-titlebar__info">
              <h1 className="detail-titlebar__heading">
                Suzuka Circuit View Hotel — Shiroko Station
              </h1>
              <p className="detail-titlebar__meta">
                ★ 4.96 · 318 reviews · Superhost · Suzuka, Mie, Japan · 12 min walk to Suzuka Circuit
              </p>
            </div>
            <div className="detail-titlebar__actions">
              <Button variant="tertiary" size="s" onClick={handleShare}>
                {copied ? "Link copied" : "Share"}
              </Button>
              <Button variant="tertiary" size="s" onClick={() => setSaved((s) => !s)}>
                {saved ? "Saved" : "Save"}
              </Button>
            </div>
          </div>

          <div className="detail-bento">
            <div className="detail-bento__hero">
              <img
                src={imageUrl("suzuka-circuit-suite") ?? ""}
                alt="Suzuka Circuit View Hotel suite overlooking cherry blossoms"
              />
            </div>
            <div className="detail-bento__subgrid">
              <img
                src={imageUrl("suzuka-king-bedroom") ?? ""}
                alt="King Suite bedroom"
              />
              <img
                src={imageUrl("suzuka-twin-tatami") ?? ""}
                alt="Twin Tatami room"
              />
              <img
                src={imageUrl("hinoki-onsen-bath") ?? ""}
                alt="Private hinoki cypress onsen soaking tub"
              />
              <img
                src={imageUrl("suzuka-hotel-lobby") ?? ""}
                alt="Hotel cedar lobby and coffee lounge"
              />
            </div>
          </div>
        </section>

        <section className="detail-body">
          <div className="detail-left">
            <div className="detail-block">
              <h2 className="detail-subheading">
                Boutique hotel suite · Hosted by Suzuka Grand Stay
              </h2>
              <p className="detail-muted">
                4 guests · 2 bedrooms · 3 beds · Private hinoki onsen bath
              </p>
            </div>

            <div className="detail-highlights">
              <Callout
                variant="highlight"
                title="Rare find for F1 Weekend."
                description="Only 2 suites left for Apr 2 – 6."
                showDiamond
              />
              <Callout
                variant="subtle"
                title="Direct Suzuka Circuit Access"
                description="12 min walk to Main Gate · 5 min to Kintetsu Shiroko Station · Free race-day shuttle every 10 min."
                showDiamond={false}
              />
            </div>

            <hr className="detail-divider" />

            <div className="detail-block">
              <h3 className="detail-section-title">About this stay</h3>
              <p className="detail-copy">
                Designed for F1 Japanese Grand Prix guests seeking calm Japanese hospitality steps
                from the action. Unwind after qualifying in your private hinoki cypress bath, enjoy
                early race-day breakfast from 6:00 AM, and walk straight to Suzuka Circuit under
                spring cherry blossoms.
              </p>
            </div>

            <hr className="detail-divider" />

            <div className="detail-block">
              <h3 className="detail-subheading">Where you&apos;ll sleep</h3>
              <div className="detail-sleep-grid">
                <StayCard
                  variant="sleep"
                  title="King Suite"
                  subtitle="1 king bed · Garden view"
                  imageSrc={imageUrl("suzuka-king-bedroom") ?? ""}
                />
                <StayCard
                  variant="sleep"
                  title="Twin Tatami Room"
                  subtitle="2 single beds · Tea lounge"
                  imageSrc={imageUrl("suzuka-twin-tatami") ?? ""}
                />
              </div>
            </div>

            <hr className="detail-divider" />

            <div className="detail-block">
              <h3 className="detail-subheading">What this hotel offers</h3>
              <div className="detail-amenities">
                {AMENITIES.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </div>
          </div>

          <aside className="detail-sidebar" aria-label="Reservation summary">
            <ReservationCard
              mode="booking"
              originalPrice="$420"
              nightlyPrice="$380"
              rating="4.96"
              reviewCount={318}
              checkIn="4/2/2026"
              checkOut="4/6/2026"
              guests="2 guests"
              lineItems={PRICE_LINES}
              totalLabel="Total before taxes"
              totalAmount="$1,520"
              ctaLabel="Reserve"
              onReserve={handleReserve}
            />
          </aside>
        </section>

        <hr className="detail-divider" />

        <section className="detail-reviews">
          <h2 className="detail-subheading">★ 4.96 · 318 reviews</h2>
          <ReviewCard mode="scale" metrics={RATING_METRICS} />
          <div className="detail-reviews__grid">
            <ReviewCard
              mode="comment"
              author="Kenji T."
              date="April 2025 · Attended Japanese GP"
              comment="Unbeatable location for Suzuka race weekend. Walking past cherry blossoms to Main Gate in 12 minutes and relaxing in the hinoki onsen afterward made the trip unforgettable."
            />
            <ReviewCard
              mode="comment"
              author="Claire M."
              date="April 2025 · Attended Japanese GP"
              comment="Super clean Japanese design, super fast Wi-Fi, and the 6 AM breakfast before Sunday race day was a lifesaver. Easily our favorite F1 hotel stay."
            />
          </div>
        </section>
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
