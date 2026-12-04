import axios from 'axios'

const KEY = import.meta.env.VITE_OPENWEATHER_KEY

export async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${KEY}&units=metric`
  const res = await axios.get(url)
    return res.data
}
