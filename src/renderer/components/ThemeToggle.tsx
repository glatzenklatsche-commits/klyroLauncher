import '../styles/components/theme-toggle.scss'

interface ThemeToggleProps {
  toggleTheme: () => void
  currentTheme: 'dark' | 'light'
}

export default function ThemeToggle({ toggleTheme, currentTheme }: ThemeToggleProps) {
  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme" title="Switch theme">
      {currentTheme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}