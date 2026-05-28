# NimbusIQ - Climate Intelligence Platform

NimbusIQ is a premium, portfolio-ready weather analytics dashboard built with React, Vite, Tailwind CSS v4, Zustand, Framer Motion, Recharts, and OpenWeather API.

## What Makes It Unique

- Futuristic SaaS-inspired visual identity (not a generic weather clone)
- Layered glassmorphism with glow accents, animated orbs, and atmospheric particles
- Bento-grid dashboard composition with asymmetric analytics sections
- Climate-focused naming and storytelling: insights, trends, comfort index, watchlist
- Rich micro-interactions, hover depth, smooth motion transitions, and shimmer loading

## Core Features

- Real-time weather and periodic refresh
- Forecast trend analytics (temperature, rain probability, humidity, wind)
- Air Quality Index + pollutant breakdown
- Favorites watchlist and recent city search behavior
- Debounced city search and geolocation support
- Celsius/Fahrenheit toggle and persisted dark/light theme
- Progressive Web App support
- Responsive layout with animated mobile sidebar

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM
- Zustand
- Axios
- Framer Motion
- Recharts
- Lucide React

## Environment

Create a `.env` file in project root:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

## Run

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Folder Structure

```text
src/
  assets/
  components/
  hooks/
  layouts/
  pages/
  routes/
  services/
  store/
  utils/
```

## API Endpoints

- Geocoding (`/geo/1.0`)
- Current weather (`/data/2.5/weather`)
- Forecast (`/data/2.5/forecast`)
- Air pollution (`/data/2.5/air_pollution`)

## Deploy

Deploy `dist` to Vercel, Netlify, Cloudflare Pages, or any static host after:

```bash
npm run build
```

