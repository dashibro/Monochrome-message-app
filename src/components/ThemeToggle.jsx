import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="theme-panel">
      <span>{theme === 'light' ? 'Light' : 'Dark'} Mode</span>
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        <div className="theme-toggle-thumb" />
      </button>
    </div>
  )
}
