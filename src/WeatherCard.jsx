export default function WeatherCard({ weather }) {
    const { name, main, wind } = weather
  const icon = weather.weather[0].icon
    const description = weather.weather[0].description

  return (
      <div className="weather-card">
    <h2>{name}</h2>
        <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt={description} />
      <p className="temp">{Math.round(main.temp)}°C</p>
    <p className="desc">{description}</p>
        <p>Humidity: {main.humidity}%</p>
      <p>Wind: {wind.speed} m/s</p>
    </div>
  )
}
