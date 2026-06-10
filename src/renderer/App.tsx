import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import BigPicture from './pages/BigPicture'
import Settings from './pages/Settings'
import './styles/app.scss'

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null
    if (savedTheme) {
      setTheme(savedTheme)
    }
    document.documentElement.setAttribute('data-theme', savedTheme || 'dark')
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  return (
    <Router>
      <div className="app" data-theme={theme}>
        <Routes>
          <Route path="/" element={<Dashboard toggleTheme={toggleTheme} currentTheme={theme} />} />
          <Route path="/big-picture" element={<BigPicture toggleTheme={toggleTheme} currentTheme={theme} />} />
          <Route path="/settings" element={<Settings toggleTheme={toggleTheme} currentTheme={theme} />} />
        </Routes>
      </div>
    </Router>
  )
}