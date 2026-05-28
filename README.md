# SkyCast Pro - Weather Dashboard

Modern, fully responsive, production-ready weather dashboard built with React, Vite, Tailwind CSS v4, Zustand, Framer Motion, Recharts, and OpenWeather API.

## Features

- Real-time current weather and 7-day forecast
- Hourly analytics charts (temperature, rain probability, humidity, wind)
- Air Quality Index page
- City search with debounce and recent searches
- Browser geolocation support
- Favorites / saved cities
- Celsius/Fahrenheit toggle
- Dark/light theme with persistence
- Weather highlights (sunrise/sunset, UV, visibility, pressure, humidity, wind)
- Weather alerts section
- PWA-ready configuration using `vite-plugin-pwa`
- Responsive glassmorphism dashboard UI with animated transitions

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM
- Axios
- Framer Motion
- Recharts
- Lucide React
- Zustand

## Environment Setup

Create a `.env` file in project root:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

## Run Locally

```bash
npm install
npm run dev
```

## Build For Production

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

## API Notes

- Uses OpenWeather endpoints:
  - Geocoding (`/geo/1.0`)
  - Current weather (`/data/2.5/weather`)
  - One Call (`/data/2.5/onecall`)
  - Air pollution (`/data/2.5/air_pollution`)
- API key is read from `import.meta.env.VITE_WEATHER_API_KEY`.

## Deployment

Deploy the `dist` output to Vercel, Netlify, Cloudflare Pages, or any static hosting provider after running:

```bash
npm run build
```
