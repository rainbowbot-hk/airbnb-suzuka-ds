import { useMemo, useState } from "react";
import { imageUrl } from "@/assets/images";
import { Navbar } from "@/components/Navbar";
import { Chip } from "@/components/Chip";
import { StayCard } from "@/components/StayCard";
import { Link } from "@/components/Link";
import "./HomePage.css";

interface HotelStay {
  id: string;
  title: string;
  subtitle: string;
  dates: string;
  price: string;
  rating: string;
  imageName: string;
  categories: string[];
}

const CATEGORIES = [
  "All Stays",
  "Near Suzuka Circuit",
  "Near Station",
  "Onsen & Spa",
  "Race Weekend",
];

const HOTEL_STAYS: HotelStay[] = [
  {
    id: "suzuka-circuit-view",
    title: "Suzuka Circuit View Hotel",
    subtitle: "12 min walk to Suzuka Circuit · Shiroko",
    dates: "Apr 2 – 6",
    price: "$380 night",
    rating: "4.96",
    imageName: "suzuka-circuit-suite",
    categories: ["Near Suzuka Circuit", "Near Station", "Onsen & Spa", "Race Weekend"],
  },
  {
    id: "shiroko-ryokan",
    title: "Shiroko Station Ryokan Inn",
    subtitle: "3 min walk to Circuit Shuttle Bus",
    dates: "Apr 2 – 6",
    price: "$310 night",
    rating: "4.92",
    imageName: "shiroko-ryokan-inn",
    categories: ["Near Suzuka Circuit", "Near Station", "Race Weekend"],
  },
  {
    id: "nagoya-sky",
    title: "Nagoya Station Sky Hotel",
    subtitle: "40 min Kintetsu Express to Suzuka",
    dates: "Apr 2 – 6",
    price: "$245 night",
    rating: "4.94",
    imageName: "nagoya-station-sky",
    categories: ["Near Station", "Race Weekend"],
  },
  {
    id: "hinoki-onsen",
    title: "Hinoki Onsen Suites Mie",
    subtitle: "Private cypress bath · 15 min drive",
    dates: "Apr 2 – 6",
    price: "$410 night",
    rating: "4.98",
    imageName: "hinoki-onsen-bath",
    categories: ["Near Suzuka Circuit", "Onsen & Spa"],
  },
  {
    id: "yokkaichi-bayfront",
    title: "Yokkaichi Bayfront Hotel",
    subtitle: "20 min train to Shiroko Station",
    dates: "Apr 2 – 6",
    price: "$220 night",
    rating: "4.88",
    imageName: "yokkaichi-bayfront",
    categories: ["Near Station", "Race Weekend"],
  },
  {
    id: "cedar-tatami-tsu",
    title: "Cedar & Tatami Hotel Tsu",
    subtitle: "18 min train to Suzuka Circuit Ino",
    dates: "Apr 2 – 6",
    price: "$265 night",
    rating: "4.91",
    imageName: "suzuka-twin-tatami",
    categories: ["Near Station", "Onsen & Spa"],
  },
  {
    id: "kintetsu-terrace",
    title: "Kintetsu Terrace Boutique",
    subtitle: "5 min walk to Shiroko Station",
    dates: "Apr 2 – 6",
    price: "$295 night",
    rating: "4.90",
    imageName: "suzuka-hotel-lobby",
    categories: ["Near Suzuka Circuit", "Near Station"],
  },
  {
    id: "suzuka-cedar-king",
    title: "Suzuka Cedar King Suites",
    subtitle: "10 min shuttle to Main Grandstand",
    dates: "Apr 2 – 6",
    price: "$340 night",
    rating: "4.95",
    imageName: "suzuka-king-bedroom",
    categories: ["Near Suzuka Circuit", "Race Weekend"],
  },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All Stays");
  const [searchQuery, setSearchQuery] = useState("Suzuka, Mie, Japan");
  const [activeFilter, setActiveFilter] = useState("");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const visibleStays = useMemo(() => {
    const q = activeFilter.trim().toLowerCase();
    return HOTEL_STAYS.filter((stay) => {
      const catMatch =
        selectedCategory === "All Stays" || stay.categories.includes(selectedCategory);
      const qMatch =
        !q ||
        q === "suzuka, mie, japan" ||
        stay.title.toLowerCase().includes(q) ||
        stay.subtitle.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [selectedCategory, activeFilter]);

  function toggleFavorite(id: string) {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function openListing() {
    window.location.assign("/listing");
  }

  const heroImage = imageUrl("hero-suzuka-circuit");

  return (
    <div className="page-shell">
      <Navbar showMiniSearch={false} homeHref="/" />

      <section
        className="home-hero"
        style={
          heroImage
            ? {
                backgroundImage: `linear-gradient(var(--color-overlay), var(--color-overlay)), url(${heroImage})`,
              }
            : undefined
        }
      >
        <div className="home-hero__inner">
          <span className="home-hero__badge">
            2026 F1 Japanese Grand Prix · Suzuka Circuit · Apr 2 – 6
          </span>
          <h1 className="home-hero__title">Stay minutes from Suzuka Circuit</h1>
          <p className="home-hero__subtitle">
            Curated Japanese hotels and ryokans with direct race-day shuttle access.
          </p>
          <div className="home-hero__search">
            <Navbar
              mode="hero-search"
              location={searchQuery}
              checkIn="Apr 2"
              checkOut="Apr 6"
              guests="2 guests"
              onLocationChange={(val) => {
                setSearchQuery(val);
                if (!val.trim()) setActiveFilter("");
              }}
              onSearch={(val) => setActiveFilter(val)}
            />
          </div>
        </div>
      </section>

      <main className="page-container home-main">
        <div className="home-filters" role="group" aria-label="Filter hotels by category">
          {CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Chip>
          ))}
        </div>

        <section className="home-section">
          <div className="home-section__header">
            <h2 className="home-section__title">Top hotels for F1 Japanese Grand Prix</h2>
            <p className="home-section__count">
              {visibleStays.length} stays available · Apr 2 – 6, 2026
            </p>
          </div>

          {visibleStays.length === 0 ? (
            <div className="home-empty">
              <p className="home-empty__text">No hotels matched your search. Try another area or category.</p>
            </div>
          ) : (
            <div className="home-grid">
              {visibleStays.map((stay) => (
                <StayCard
                  key={stay.id}
                  variant="listing"
                  title={stay.title}
                  subtitle={stay.subtitle}
                  dates={stay.dates}
                  price={stay.price}
                  rating={stay.rating}
                  imageSrc={imageUrl(stay.imageName) ?? ""}
                  imageAlt={stay.title}
                  favorited={Boolean(favorites[stay.id])}
                  onToggleFavorite={() => toggleFavorite(stay.id)}
                  onSelect={openListing}
                  href="/listing"
                />
              ))}
            </div>
          )}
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
