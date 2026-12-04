# COMP3123 Lab Test 2 - Weather App

React + Vite weather app using the OpenWeatherMap current weather API.

Author: Travis Eweka (101583426)

Live: https://travis-bug-101583426-comp3123-labte.vercel.app

## API

- Endpoint: `GET https://api.openweathermap.org/data/2.5/weather`
- Query: `q=<city>&appid=<key>&units=metric`
- `units=metric` returns temperature in Celsius (without it the API returns Kelvin).
- Fields used: `name`, `main.temp`, `main.humidity`, `wind.speed`, `weather[0].description`, `weather[0].icon`
- Icon: `https://openweathermap.org/img/wn/<icon>@2x.png`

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
- `src/App.jsx` - weather/loading/error state, loads Toronto on first render with `useEffect`

## Screenshots

Toronto loaded on first render:

![Toronto on load](screenshots/01-toronto-on-load.png)

Searching for Lagos:

![Search Lagos](screenshots/02-search-lagos.png)

Postman 200 OK response for Toronto (API key hidden):

![Postman response](screenshots/03-postman.png)

## Notes

- The API key is read from `VITE_OPENWEATHER_KEY`. `.env` is gitignored; set the same variable in Vercel.
- Vite inlines the key at build time, so redeploy after changing it.
- An unknown city shows "City not found"; other failures show a generic error message.
