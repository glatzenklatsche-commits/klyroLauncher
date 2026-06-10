import { useState } from 'react'
import '../styles/components/game-library.scss'

export default function GameLibrary() {
  const [games] = useState([
    { id: 1, name: 'Elden Ring', image: '🗡️' },
    { id: 2, name: 'Baldurs Gate 3', image: '🐉' },
    { id: 3, name: 'Cyberpunk 2077', image: '🤖' },
    { id: 4, name: 'Starfield', image: '🌌' },
    { id: 5, name: 'Portal 2', image: '🔶' },
    { id: 6, name: 'Half-Life 2', image: '⚡' }
  ])

  return (
    <div className="game-library">
      <div className="game-grid">
        {games.map(game => (
          <div key={game.id} className="game-card">
            <div className="game-image">{game.image}</div>
            <div className="game-info">
              <h3>{game.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}