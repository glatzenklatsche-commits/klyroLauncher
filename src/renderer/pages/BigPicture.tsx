import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import GameGrid from '../components/GameGrid'
import ThemeToggle from '../components/ThemeToggle'
import '../styles/pages/big-picture.scss'

interface BigPictureProps {
  toggleTheme: () => void
  currentTheme: 'dark' | 'light'
}

export default function BigPicture({ toggleTheme, currentTheme }: BigPictureProps) {
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const saved = localStorage.getItem('bigPictureBackground')
    if (saved) setBackgroundImage(saved)
  }, [])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageData = event.target?.result as string
        setBackgroundImage(imageData)
        localStorage.setItem('bigPictureBackground', imageData)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="big-picture" style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}>
      <div className="big-picture-overlay">
        <div className="big-picture-header">
          <h1>🎮 KlyroLauncher</h1>
          <div className="big-picture-controls">
            <ThemeToggle toggleTheme={toggleTheme} currentTheme={currentTheme} />
            <button className="btn-back" onClick={() => navigate('/')} title="Back to Dashboard">← Back</button>
          </div>
        </div>

        <div className="big-picture-content">
          <GameGrid />
        </div>

        <div className="big-picture-footer">
          <label className="btn-background-upload">
            📁 Custom Background
            <input type="file" accept="image/*" onChange={handleFileUpload} hidden />
          </label>
        </div>
      </div>
    </div>
  )
}