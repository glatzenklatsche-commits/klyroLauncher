import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import '../styles/components/header.scss'

interface HeaderProps {
  toggleTheme: () => void
  currentTheme: 'dark' | 'light'
}

export default function Header({ toggleTheme, currentTheme }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-logo">
        <Link to="/">🎮 KlyroLauncher</Link>
      </div>
      <nav className="header-nav">
        <Link to="/">Dashboard</Link>
        <Link to="/big-picture">Big Picture</Link>
        <Link to="/settings">Settings</Link>
      </nav>
      <ThemeToggle toggleTheme={toggleTheme} currentTheme={currentTheme} />
    </header>
  )
}