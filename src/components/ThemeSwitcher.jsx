import { Moon, Sun } from 'lucide-react'
import { useWeatherStore } from '../store/weatherStore'

function ThemeSwitcher() {
  const theme = useWeatherStore((state) => state.theme)
  const toggleTheme = useWeatherStore((state) => state.toggleTheme)

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl transition hover:scale-105"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <Sun size={18} className="text-amber-300" /> : <Moon size={18} className="text-indigo-400" />}
    </button>
  )
}

export default ThemeSwitcher

