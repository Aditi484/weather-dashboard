import { TrendingUp } from 'lucide-react'
import WeatherChart from '../components/WeatherChart'
import { useWeatherStore } from '../store/weatherStore'
import { formatForecastData } from '../utils/weatherUtils'

function ForecastDetails() {
  const weatherBundle = useWeatherStore((state) => state.weatherBundle)
  const transformed = formatForecastData(weatherBundle?.forecast)
  const hourly = transformed?.hourly ?? []

  if (!weatherBundle?.forecast) {
    return <div className="glass-panel rounded-2xl p-6">No forecast data yet. Search a city first.</div>
  }

  if (!hourly.length) {
    return <div className="glass-panel rounded-2xl p-6">Forecast data is unavailable for this location.</div>
  }

  return (
    <div className="space-y-4">
      <div className="glass-panel-strong rounded-2xl p-5">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">Weather Trends</p>
        <h2 className="mt-2 flex items-center gap-2 text-xl font-semibold text-white"><TrendingUp size={18} /> Climate Trend Studio</h2>
        <p className="mt-1 text-sm soft-text">Interactive signal charts for temperature, rain probability, humidity, and wind behavior.</p>
      </div>
      <div className="grid gap-4 2xl:grid-cols-2">
        <WeatherChart title="Hourly Temperature" hourly={hourly} dataKey="temp" color="#22d3ee" />
        <WeatherChart title="Rain Probability" hourly={hourly} dataKey="pop" color="#60a5fa" />
        <WeatherChart title="Humidity Analytics" hourly={hourly} dataKey="humidity" color="#34d399" />
        <WeatherChart title="Wind Analytics" hourly={hourly} dataKey="wind" color="#facc15" />
      </div>
    </div>
  )
}

export default ForecastDetails

