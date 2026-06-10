import { useState } from 'react'
import '../styles/components/game-grid.scss'

export default function GameGrid() {
  const [games] = useState([
    { id: 1, name: 'Game 1' },
    { id: 2, name: 'Game 2' },
    { id: 3, name: 'Game 3' },
    { id: 4, name: 'Game 4' },
    { id: 5, name: 'Game 5' },
    { id: 6, name: 'Game 6' }
  ])

  return (
    <div className="game-grid">
      {games.map(game => (
        <div key={game.id} className="game-tile">
          <div className="game-tile-inner">🎮</div>
          <div className="game-tile-label">{game.name}</div>
        </div>
      ))}
    </div>
  )
}