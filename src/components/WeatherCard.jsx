import { CloudRain, Star, StarOff } from 'lucide-react'
import { formatTemp } from '../utils/weatherUtils'

function WeatherCard({ current, unit, isFavorite, onToggleFavorite, rainChance = 0 }) {
  const temp = current?.main?.temp
  const description = current?.weather?.[0]?.description ?? 'No weather description'

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-300">Current Weather</p>
          <h2 className="text-4xl font-bold text-white">{formatTemp(temp, unit)}</h2>
          <p className="text-slate-200">{description}</p>
        </div>
        <button
          type="button"
          onClick={onToggleFavorite}
          className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
          aria-label="Toggle favorite"
        >
          {isFavorite ? <Star className="text-amber-300" /> : <StarOff className="text-slate-300" />}
        </button>
      </div>
      <div className="flex items-center gap-2 text-sm text-slate-200">
        <CloudRain size={16} />
        Chance of rain: {Math.round(Number(rainChance ?? 0) * 100)}%
      </div>
    </div>
  )
}

export default WeatherCard
