# COMP3123 Lab Test 2 - Weather App

React + Vite weather app using the OpenWeatherMap current weather API.

## Setup

```bash
npm install
cp .env.example .env   # then put your key in VITE_OPENWEATHER_KEY
npm run dev
```

## Files

- `src/api.js` - `getWeather(city)` (axios, `units=metric`)
- `src/SearchBar.jsx` - controlled input, calls `onSearch` prop on submit
- `src/WeatherCard.jsx` - city, temp, description, humidity, wind, icon
- `src/App.jsx` - weather/loading/error state, loads Toronto on first render
