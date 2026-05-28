import { CloudRain, Star, StarOff, Waves, ThermometerSun } from 'lucide-react'
import { formatTemp } from '../utils/weatherUtils'

function WeatherCard({ current, unit, isFavorite, onToggleFavorite, rainChance = 0 }) {
  const temp = current?.main?.temp
  const description = current?.weather?.[0]?.description ?? 'No weather description'
  const location = current?.name ?? 'Unknown location'

  return (
    <div className="glass-panel-strong panel-hover relative overflow-hidden rounded-3xl p-6 md:p-7">
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 rounded-full bg-indigo-400/20 blur-2xl" />

      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Current Conditions</p>
          <h2 className="mt-2 text-4xl font-bold text-white md:text-5xl">{formatTemp(temp, unit)}</h2>
          <p className="mt-1 text-sm text-slate-200">{description}</p>
          <p className="mt-1 text-xs soft-text">{location}</p>
        </div>
        <button
          type="button"
          onClick={onToggleFavorite}
          className="rounded-xl border border-white/20 bg-white/10 p-2 transition hover:scale-105 hover:bg-white/20"
          aria-label="Toggle favorite"
        >
          {isFavorite ? <Star className="text-amber-300" /> : <StarOff className="text-slate-300" />}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-sm text-cyan-100">
          <p className="mb-1 flex items-center gap-2"><CloudRain size={14} /> Rain Probability</p>
          <p className="text-lg font-semibold">{Math.round(Number(rainChance ?? 0) * 100)}%</p>
        </div>
        <div className="rounded-xl border border-indigo-300/20 bg-indigo-300/10 p-3 text-sm text-indigo-100">
          <p className="mb-1 flex items-center gap-2"><ThermometerSun size={14} /> Feels Ambient</p>
          <p className="text-lg font-semibold">{formatTemp(current?.main?.feels_like, unit)}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-xs soft-text">
        <Waves size={14} /> Updated from live city weather stream
      </div>
    </div>
  )
}

export default WeatherCard

