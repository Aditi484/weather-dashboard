import { formatDateTime, formatTemp } from '../utils/weatherUtils'

function ForecastCard({ day, unit }) {
  const mainWeather = day?.weather?.[0]?.main ?? 'N/A'
  const maxTemp = day?.temp?.max
  const minTemp = day?.temp?.min

  return (
    <div className="glass-panel rounded-2xl p-4">
      <p className="text-xs text-slate-300">{formatDateTime(day?.dt ?? 0, 'ddd')}</p>
      <p className="text-sm text-slate-200">{mainWeather}</p>
      <p className="mt-2 text-lg font-semibold text-white">{formatTemp(maxTemp, unit)}</p>
      <p className="text-xs text-slate-300">Low {formatTemp(minTemp, unit)}</p>
    </div>
  )
}

export default ForecastCard
