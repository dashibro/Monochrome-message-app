import { SettingsIcon } from './Icons'
import { useTheme } from '../context/ThemeContext'

export default function UserProfile() {
  const { toggleTheme } = useTheme()

  return (
    <div className="user-profile">
      <img
        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop"
        alt=""
        className="avatar"
      />
      <div className="user-details">
        <div className="user-name">User_01</div>
        <div className="user-status">Available</div>
      </div>
      <button className="settings-btn" onClick={toggleTheme} aria-label="Toggle theme">
        <SettingsIcon />
      </button>
    </div>
  )
}
