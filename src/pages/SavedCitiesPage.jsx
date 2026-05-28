import { Trash2 } from 'lucide-react'
import { useWeatherStore } from '../store/weatherStore'

function SavedCitiesPage() {
  const favorites = useWeatherStore((state) => state.favorites)
  const toggleFavorite = useWeatherStore((state) => state.toggleFavorite)
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity)

  if (!favorites?.length) {
    return <div className="glass-panel rounded-2xl p-6">No saved cities yet.</div>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {favorites.map((city) => (
        <div key={city?.id ?? `${city?.lat}-${city?.lon}`} className="glass-panel rounded-2xl p-4">
          <p className="text-lg font-semibold text-white">{city?.name ?? 'Unknown City'}</p>
          <p className="text-sm text-slate-300">{city?.state ? `${city.state}, ` : ''}{city?.country ?? ''}</p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className="rounded-lg bg-cyan-500/30 px-3 py-1 text-sm"
              onClick={() => setSelectedCity(city)}
            >
              View
            </button>
            <button
              type="button"
              className="rounded-lg bg-rose-500/30 p-2"
              onClick={() => toggleFavorite(city)}
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SavedCitiesPage
