import { formatDateTime, formatTemp } from '../utils/weatherUtils'

function ForecastCard({ day, unit }) {
  const mainWeather = day?.weather?.[0]?.main ?? 'N/A'
  const maxTemp = day?.temp?.max
  const minTemp = day?.temp?.min
  const rain = Math.round(Number(day?.pop ?? 0) * 100)

  return (
    <div className="glass-panel panel-hover rounded-2xl p-4">
      <p className="text-xs uppercase tracking-[0.2em] soft-text">{formatDateTime(day?.dt ?? 0, 'ddd')}</p>
      <p className="mt-1 text-sm text-slate-100">{mainWeather}</p>
      <p className="mt-2 text-xl font-semibold text-white">{formatTemp(maxTemp, unit)}</p>
      <p className="text-xs soft-text">Low {formatTemp(minTemp, unit)}</p>
      <div className="mt-3 rounded-lg bg-cyan-300/10 px-2 py-1 text-xs text-cyan-100">Rain {rain}%</div>
    </div>
  )
}

export default ForecastCard

