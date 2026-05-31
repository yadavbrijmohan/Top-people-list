import React, { useState, useEffect } from 'react'
import { famousPeople, categories } from './data/people'
import PersonCard from './components/PersonCard'
import './App.css'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedId, setExpandedId] = useState(null)
  const [themeParams, setThemeParams] = useState({})

  useEffect(() => {
    // Initialize Telegram Web App
    const tg = window.Telegram?.WebApp
    if (tg) {
      tg.ready()
      tg.expand()
      setThemeParams(tg.themeParams || {})
    }
  }, [])

  const filtered = selectedCategory === 'All'
    ? famousPeople
    : famousPeople.filter(p => p.category === selectedCategory)

  return (
    <div className="app">
      <header className="header">
        <h1>🌟 Famous People</h1>
        <p className="subtitle">Discover what made them legendary</p>
      </header>

      <div className="category-bar">
        {categories.map(cat => (
          <button
            key={cat}
            className={`cat-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="cards-container">
        {filtered.map(person => (
          <PersonCard
            key={person.id}
            person={person}
            isExpanded={expandedId === person.id}
            onToggle={() => setExpandedId(expandedId === person.id ? null : person.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
