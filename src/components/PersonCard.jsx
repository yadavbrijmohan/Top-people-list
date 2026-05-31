import React from 'react'
import './PersonCard.css'

function PersonCard({ person, isExpanded, onToggle }) {
  return (
    <div className={`card ${isExpanded ? 'expanded' : ''}`} onClick={onToggle}>
      <div className="card-top">
        <div className="img-wrapper">
          <img
            src={person.image}
            alt={person.name}
            onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${person.name}&size=200&background=6c63ff&color=fff` }}
          />
          <span className="category-badge">{person.category}</span>
        </div>
        <div className="card-info">
          <h2>{person.name}</h2>
          <p className="person-title">{person.title}</p>
          <button className="toggle-btn">
            {isExpanded ? 'Hide Facts ▲' : 'Cool Facts ▼'}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="facts-section">
          <h3>✨ Why They're Legendary</h3>
          <ul className="facts-list">
            {person.coolFacts.map((fact, i) => (
              <li key={i} className="fact-item">
                <span className="fact-number">{i + 1}</span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default PersonCard
