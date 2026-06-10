import { Link } from 'react-router-dom'
import GameLibrary from '../components/GameLibrary'
import Header from '../components/Header'
import '../styles/pages/dashboard.scss'

interface DashboardProps {
  toggleTheme: () => void
  currentTheme: 'dark' | 'light'
}

export default function Dashboard({ toggleTheme, currentTheme }: DashboardProps) {
  return (
    <div className="dashboard">
      <Header toggleTheme={toggleTheme} currentTheme={currentTheme} />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <h1>Your Library</h1>
          <div className="dashboard-actions">
            <Link to="/big-picture" className="btn btn-primary">
              Big Picture Mode
            </Link>
            <Link to="/settings" className="btn btn-secondary">
              Settings
            </Link>
          </div>
        </div>
        <GameLibrary />
      </main>
    </div>
  )
}