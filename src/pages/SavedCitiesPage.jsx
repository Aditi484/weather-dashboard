import { Trash2, Star } from 'lucide-react'
import { useWeatherStore } from '../store/weatherStore'

function SavedCitiesPage() {
  const favorites = useWeatherStore((state) => state.favorites)
  const toggleFavorite = useWeatherStore((state) => state.toggleFavorite)
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity)

  if (!favorites?.length) {
    return <div className="glass-panel rounded-2xl p-6">No saved cities yet.</div>
  }

  return (
    <div className="space-y-4">
      <div className="glass-panel-strong rounded-2xl p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Watchlist</p>
        <h2 className="mt-2 flex items-center gap-2 text-xl font-semibold text-white"><Star size={18} className="text-amber-300" /> Favorite Locations</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {favorites.map((city) => (
          <div key={city?.id ?? `${city?.lat}-${city?.lon}`} className="glass-panel panel-hover rounded-2xl p-4">
            <p className="text-lg font-semibold text-white">{city?.name ?? 'Unknown City'}</p>
            <p className="text-sm soft-text">{city?.state ? `${city.state}, ` : ''}{city?.country ?? ''}</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className="rounded-lg bg-cyan-500/30 px-3 py-1 text-sm text-white transition hover:scale-105"
                onClick={() => setSelectedCity(city)}
              >
                Open Dashboard
              </button>
              <button
                type="button"
                className="rounded-lg bg-rose-500/30 p-2 text-white transition hover:scale-105"
                onClick={() => toggleFavorite(city)}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SavedCitiesPage

