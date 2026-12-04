import { useState } from 'react'

export default function SearchBar({ onSearch }) {
    const [text, setText] = useState('')

  const handleSubmit = (e) => {
      e.preventDefault()
    const city = text.trim()
      if (city) onSearch(city)
  }

    return (
  <form className="search-bar" onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter a city" value={text}
      onChange={(e) => setText(e.target.value)} />
      <button type="submit">Search</button>
  </form>
    )
}
