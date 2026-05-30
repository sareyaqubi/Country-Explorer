# World Explorer

A premium, portfolio-quality **World Explorer** website built with **Next.js App Router**. Explore all 250+ countries with detailed information, beautiful UI, and interactive features.

## Features

### Pages
- **Home** - Hero section with statistics, Country of the Day, Recently Viewed
- **Countries** - Search, filter by region, sort by population/name, responsive card grid
- **Country Details** - Full information with dynamic SEO metadata
- **Favorites** - Save and manage favorite countries (localStorage)
- **Compare** - Side-by-side comparison of two countries
- **Dashboard** - Global statistics with beautiful stat cards
- **Search** - Instant client-side search with suggestions

### Bonus Features
- Dark/Light mode with theme persistence (next-themes)
- Region filter (Asia, Europe, Africa, Americas, Oceania)
- Population sorting (High-Low, Low-High, A-Z, Z-A)
- Loading skeletons and animated spinner
- Custom 404 page
- Favorites system (localStorage)
- Country comparison feature
- Statistics dashboard
- Page transitions (Framer Motion)
- Scroll to top button
- Country of the Day (daily rotation)
- Random Country button
- Recently Viewed Countries (localStorage)
- Responsive design (mobile, tablet, desktop)
- Semantic HTML and ARIA labels

### Theme
- **Dark Mode** - Neon Coffee theme with warm amber accents
- **Light Mode** - Luxury Cream & White theme

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Theming**: next-themes
- **Data**: REST Countries API
- **Build**: Webpack

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project Structure

```
app/
  layout.js          # Root layout with theme, navbar, footer
  page.js            # Home page (server component)
  loading.js         # Loading skeleton
  not-found.js       # 404 page
  error.js           # Error boundary
  providers.js       # Theme provider wrapper
  globals.css        # Global styles and theme variables
  countries/
    page.js          # Countries listing
    [country]/
      page.js        # Country detail with generateMetadata
  favorites/
    page.js          # Favorites page (client)
  compare/
    page.js          # Compare page (client)
  dashboard/
    page.js          # Dashboard (server)
    DashboardClient.js
components/
  Navbar.js          # Sticky glassmorphism navbar
  Footer.js          # Elegant footer
  ThemeToggle.js     # Dark/light toggle
  CountryCard.js     # Country card with favorite button
  CountryOfTheDay.js # Daily featured country
  RecentlyViewed.js  # Recently visited countries
  ScrollToTop.js     # Scroll to top FAB
  PageTransition.js  # Framer Motion wrapper
  SkeletonCard.js    # Loading skeleton
lib/
  api.js             # REST Countries API functions
  useFavorites.js    # Favorites hook (localStorage)
```
