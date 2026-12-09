# Website Plan — Page 1: Home

## 1. What page are you building?
- Home
  - Address: /
  - Tab title: Airbnb · F1 Japanese Grand Prix Stays
  - For: Browsing curated Japanese hotels and ryokans near Suzuka Circuit for the 2026 F1 Japanese Grand Prix (Apr 2 – 6).

## 2. Figma link
- Home: https://www.figma.com/design/IGDSZFBo7KCCsweZ0YCB8x/Airbnb-Redesign-A2?node-id=3324-509

## 3. What sections does this page have?
1. Header: Airbnb brand logo on the left, "Become a Host" and account menu pill on the right (no duplicate mini search bar on Home).
2. Hero: Full-width photograph `hero-suzuka-circuit.jpg`, event tag "2026 F1 Japanese Grand Prix · Suzuka Circuit · Apr 2 – 6", heading "Stay minutes from Suzuka Circuit", subtitle "Curated Japanese hotels and ryokans with direct race-day shuttle access.", and centered search bar ("Suzuka, Mie, Japan", "Apr 2", "Apr 6", "2 guests").
3. Category Filter: 5 interactive pill chips — "All Stays" (selected), "Near Suzuka Circuit", "Near Station", "Onsen & Spa", "Race Weekend".
4. Stay List: Section title "Top hotels for F1 Japanese Grand Prix" with count "8 stays available · Apr 2 – 6, 2026", and a 4-column grid of 8 Japanese hotel cards:
   - Suzuka Circuit View Hotel · 12 min walk to Suzuka Circuit · Shiroko · Apr 2 – 6 · $380 night · 4.96 · suzuka-circuit-suite.jpg
   - Shiroko Station Ryokan Inn · 3 min walk to Circuit Shuttle Bus · Apr 2 – 6 · $310 night · 4.92 · shiroko-ryokan-inn.jpg
   - Nagoya Station Sky Hotel · 40 min Kintetsu Express to Suzuka · Apr 2 – 6 · $245 night · 4.94 · nagoya-station-sky.jpg
   - Hinoki Onsen Suites Mie · Private cypress bath · 15 min drive · Apr 2 – 6 · $410 night · 4.98 · hinoki-onsen-bath.jpg
   - Yokkaichi Bayfront Hotel · 20 min train to Shiroko Station · Apr 2 – 6 · $220 night · 4.88 · yokkaichi-bayfront.jpg
   - Cedar & Tatami Hotel Tsu · 18 min train to Suzuka Circuit Ino · Apr 2 – 6 · $265 night · 4.91 · suzuka-twin-tatami.jpg
   - Kintetsu Terrace Boutique · 5 min walk to Shiroko Station · Apr 2 – 6 · $295 night · 4.90 · suzuka-hotel-lobby.jpg
   - Suzuka Cedar King Suites · 10 min shuttle to Main Grandstand · Apr 2 – 6 · $340 night · 4.95 · suzuka-king-bedroom.jpg
5. Footer: "© 2026 Airbnb · F1 Japanese Grand Prix Stays · SD3781" and links "Privacy", "Terms", "Sitemap", "Support".

## 4. What does each section do?
- Header, brand logo: goes to `/`
- Hero, search bar: filters hotel cards live by typed city/hotel name; shows empty state message if nothing matches
- Category Filter, chips: switches active category and filters the hotel list
- Stay List, hotel card: goes to `/listing`
- Stay List, heart icon: toggles favorite state without navigating away

## 5. Design rules
- Desktop width: 1440px max container, 80px left/right margins (1280px inner content width)
- Space between sections: 48px
- Space between cards: 24px
- Cards per row: 4 on desktop
