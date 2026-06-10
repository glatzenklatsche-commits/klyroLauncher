import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import '../styles/pages/settings.scss'

interface SettingsProps {
  toggleTheme: () => void
  currentTheme: 'dark' | 'light'
}

export default function Settings({ toggleTheme, currentTheme }: SettingsProps) {
  const [settings, setSettings] = useState({
    autoLaunch: false,
    notifications: true,
    hardwareAcceleration: true,
    controllerSupport: true
  })
  const navigate = useNavigate()

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <div className="settings">
      <Header toggleTheme={toggleTheme} currentTheme={currentTheme} />
      <main className="settings-main">
        <h1>Settings</h1>
        <div className="settings-panel">
          <div className="settings-section">
            <h2>General</h2>
            <div className="setting-item">
              <label>
                <input type="checkbox" checked={settings.autoLaunch} onChange={() => handleToggle('autoLaunch')} />
                Auto-launch on startup
              </label>
            </div>
            <div className="setting-item">
              <label>
                <input type="checkbox" checked={settings.notifications} onChange={() => handleToggle('notifications')} />
                Enable notifications
              </label>
            </div>
          </div>

          <div className="settings-section">
            <h2>Performance</h2>
            <div className="setting-item">
              <label>
                <input type="checkbox" checked={settings.hardwareAcceleration} onChange={() => handleToggle('hardwareAcceleration')} />
                Hardware acceleration
              </label>
            </div>
          </div>

          <div className="settings-section">
            <h2>Input</h2>
            <div className="setting-item">
              <label>
                <input type="checkbox" checked={settings.controllerSupport} onChange={() => handleToggle('controllerSupport')} />
                Controller support
              </label>
            </div>
          </div>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/')} style={{ marginTop: '20px' }}>Back to Dashboard</button>
      </main>
    </div>
  )
}