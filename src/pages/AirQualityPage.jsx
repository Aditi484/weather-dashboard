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
      <AQICard aqiData={weatherBundle?.airQuality} />
      {entries.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([key, value]) => (
            <div key={key} className="glass-panel rounded-2xl p-4">
              <p className="text-xs uppercase text-slate-300">{key}</p>
              <p className="text-xl font-semibold text-white">{value ?? '--'}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-2xl p-6 text-slate-300">No AQI components available.</div>
      )}
    </div>
  )
}

export default AirQualityPage
