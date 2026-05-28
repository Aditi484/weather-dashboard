import { Thermometer, Wind, Droplets, Gauge } from 'lucide-react'
import { motion } from 'framer-motion'
import { formatTemp, getWindDirection } from '../utils/weatherUtils'

function WeatherHighlights({ current, unit }) {
  const feelsLike = current?.main?.feels_like
  const windSpeed = current?.wind?.speed
  const windDeg = current?.wind?.deg
  const humidity = current?.main?.humidity
  const pressure = current?.main?.pressure

  const items = [
    { icon: Thermometer, label: 'Feels Like Analytics', value: formatTemp(feelsLike, unit), tone: 'from-fuchsia-400/25 to-indigo-400/20' },
    {
      icon: Wind,
      label: 'Wind Dynamics',
      value: `${Math.round(Number(windSpeed ?? 0))} ${unit === 'metric' ? 'm/s' : 'mph'} ${getWindDirection(windDeg ?? 0)}`,
      tone: 'from-cyan-400/25 to-blue-400/20',
    },
    { icon: Droplets, label: 'Moisture Comfort', value: `${humidity ?? '--'}%`, tone: 'from-teal-400/25 to-cyan-400/20' },
    { icon: Gauge, label: 'Pressure Pulse', value: `${pressure ?? '--'} hPa`, tone: 'from-violet-400/25 to-fuchsia-400/20' },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * index }}
          className={`glass-panel panel-hover relative overflow-hidden rounded-2xl bg-gradient-to-br ${item.tone} p-4`}
        >
          <item.icon className="mb-2 text-cyan-200" size={18} />
          <p className="text-xs uppercase tracking-[0.18em] soft-text">{item.label}</p>
          <p className="mt-1 text-lg font-semibold text-white">{item.value}</p>
        </motion.div>
      ))}
    </div>
  )
}

export default WeatherHighlights

