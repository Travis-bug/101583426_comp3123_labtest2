import { useState, useEffect } from 'react'
import { getWeather } from './api'
import SearchBar from './SearchBar'
import WeatherCard from './WeatherCard'
import './App.css'

export default function App() {
    const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

  const handleSearch = async (city) => {
      setLoading(true)
    setError('')
      try {
        const data = await getWeather(city)
          setWeather(data)
      } catch (err) {
      setWeather(null)
        if (err.response && err.response.status === 404) {
            setError(`City "${city}" not found.`)
        } else {
          setError('Could not load weather. Check your API key and connection.')
        }
      } finally {
    setLoading(false)
      }
  }

    useEffect(() => {
      handleSearch('Toronto')
  }, [])

  return (
      <div className="app">
    <h1>Weather App</h1>
        <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
      {weather && !loading && <WeatherCard weather={weather} />}
    </div>
  )
}
