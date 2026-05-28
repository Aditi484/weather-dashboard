import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import { useClock } from '../hooks/useClock'
import { useDebounce } from '../hooks/useDebounce'
import { searchCities } from '../services/weatherService'
import { useWeatherStore } from '../store/weatherStore'

function AppLayout() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const debouncedQuery = useDebounce(query)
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

  const backgroundClass = useMemo(() => {
    return theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
  }, [theme])

  const onSelectSuggestion = (city) => {
    setSelectedCity(city)
    addRecentSearch(city.name)
    setQuery(city.name)
    setSuggestions([])
  }

  return (
    <div className={`min-h-screen ${backgroundClass} px-3 py-4 md:px-6`}>
      <div className="mx-auto flex max-w-7xl gap-4">
        <Sidebar />
        <main className="w-full">
          <Navbar
            searchValue={query}
            onSearchChange={setQuery}
            suggestions={suggestions}
            onSelectSuggestion={onSelectSuggestion}
            now={now}
          />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export default AppLayout
