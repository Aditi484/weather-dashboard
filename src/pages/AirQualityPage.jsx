import AQICard from '../components/AQICard'
import { useWeatherStore } from '../store/weatherStore'

function AirQualityPage() {
  const weatherBundle = useWeatherStore((state) => state.weatherBundle)
  const components = weatherBundle?.airQuality?.list?.[0]?.components ?? {}

  if (!weatherBundle?.airQuality) {
    return <div className="glass-panel rounded-2xl p-6">No AQI data yet. Search for a city first.</div>
  }

  const entries = Object.entries(components)

  return (
    <div className="space-y-4">
      <div className="glass-panel-strong rounded-2xl p-5">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">Air Intelligence</p>
        <h2 className="mt-2 text-xl font-semibold text-white">Pollution Component Breakdown</h2>
      </div>

      <AQICard aqiData={weatherBundle?.airQuality} />

      {entries.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([key, value]) => (
            <div key={key} className="glass-panel panel-hover rounded-2xl p-4">
              <p className="text-xs uppercase tracking-[0.16em] soft-text">{key}</p>
              <p className="mt-1 text-xl font-semibold text-white">{value ?? '--'}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-2xl p-6 soft-text">No AQI components available.</div>
      )}
    </div>
  )
}

export default AirQualityPage

