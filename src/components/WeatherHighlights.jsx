import { Thermometer, Wind, Droplets, Gauge } from 'lucide-react'
import { formatTemp, getWindDirection } from '../utils/weatherUtils'

function WeatherHighlights({ current, unit }) {
  const feelsLike = current?.main?.feels_like
  const windSpeed = current?.wind?.speed
  const windDeg = current?.wind?.deg
  const humidity = current?.main?.humidity
  const pressure = current?.main?.pressure

  const items = [
    { icon: Thermometer, label: 'Feels Like', value: formatTemp(feelsLike, unit) },
    {
      icon: Wind,
      label: 'Wind',
      value: `${Math.round(Number(windSpeed ?? 0))} ${unit === 'metric' ? 'm/s' : 'mph'} ${getWindDirection(windDeg ?? 0)}`,
    },
    { icon: Droplets, label: 'Humidity', value: `${humidity ?? '--'}%` },
    { icon: Gauge, label: 'Pressure', value: `${pressure ?? '--'} hPa` },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="glass-panel rounded-2xl p-4">
          <item.icon className="mb-2 text-cyan-300" size={18} />
          <p className="text-xs text-slate-300">{item.label}</p>
          <p className="text-lg font-semibold text-white">{item.value}</p>
        </div>
      ))}
    </div>
  )
}

export default WeatherHighlights
