import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { useClock } from '../hooks/useClock'
import { useDebounce } from '../hooks/useDebounce'
import { searchCities } from '../services/weatherService'
import { useWeatherStore } from '../store/weatherStore'

function AppLayout() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const debouncedQuery = useDebounce(query)
  const location = useLocation()
  const now = useClock()
  const theme = useWeatherStore((state) => state.theme)
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity)
  const addRecentSearch = useWeatherStore((state) => state.addRecentSearch)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    async function loadSuggestions() {
      if (!debouncedQuery || debouncedQuery.length < 2) {
        setSuggestions([])
        return
      }
      try {
        const result = await searchCities(debouncedQuery)
        setSuggestions(result)
      } catch {
        setSuggestions([])
      }
    }

    loadSuggestions()
  }, [debouncedQuery])

  const backgroundClass = useMemo(
    () => (theme === 'dark' ? 'text-slate-100' : 'text-slate-900'),
    [theme],
  )

  const onSelectSuggestion = (city) => {
    setSelectedCity(city)
    addRecentSearch(city?.name ?? '')
    setQuery(city?.name ?? '')
    setSuggestions([])
  }

  return (
    <div className={`relative min-h-screen overflow-hidden ${backgroundClass} px-3 py-4 md:px-6`}>
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 16 }).map((_, index) => (
          <span
            key={index}
            className="weather-particle"
            style={{
              left: `${(index * 7) % 100}%`,
              top: `${(index * 13) % 100}%`,
              animationDelay: `${index * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex max-w-[1500px] gap-4">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="w-full lg:pl-0">
          <Navbar
            searchValue={query}
            onSearchChange={setQuery}
            suggestions={suggestions}
            onSelectSuggestion={onSelectSuggestion}
            now={now}
            onOpenSidebar={() => setSidebarOpen(true)}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default AppLayout

