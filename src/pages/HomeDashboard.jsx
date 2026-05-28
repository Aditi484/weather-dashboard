import { useEffect, useMemo } from 'react'
import { MapPinned, Sunrise, Sunset, Eye, Radiation } from 'lucide-react'
import AQICard from '../components/AQICard'
import ErrorMessage from '../components/ErrorMessage'
import ForecastCard from '../components/ForecastCard'
import SkeletonLoader from '../components/SkeletonLoader'
import WeatherCard from '../components/WeatherCard'
import WeatherChart from '../components/WeatherChart'
import WeatherHighlights from '../components/WeatherHighlights'
import { getCityByCoords, getWeatherBundle } from '../services/weatherService'
import { formatDateTime, formatForecastData } from '../utils/weatherUtils'
import { useWeatherStore } from '../store/weatherStore'

function HomeDashboard() {
  const unit = useWeatherStore((state) => state.unit)
  const selectedCity = useWeatherStore((state) => state.selectedCity)
  const weatherBundle = useWeatherStore((state) => state.weatherBundle)
  const loading = useWeatherStore((state) => state.loading)
  const error = useWeatherStore((state) => state.error)
  const setLoading = useWeatherStore((state) => state.setLoading)
  const setError = useWeatherStore((state) => state.setError)
  const setWeatherBundle = useWeatherStore((state) => state.setWeatherBundle)
  const favorites = useWeatherStore((state) => state.favorites)
  const toggleFavorite = useWeatherStore((state) => state.toggleFavorite)
  const addRecentSearch = useWeatherStore((state) => state.addRecentSearch)
  const setSelectedCity = useWeatherStore((state) => state.setSelectedCity)

  const transformedForecast = useMemo(
    () => formatForecastData(weatherBundle?.forecast),
    [weatherBundle?.forecast],
  )

  const requestGeolocation = () => {
    if (!navigator?.geolocation) {
      setError('Geolocation is not supported on this browser.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const city = await getCityByCoords(coords?.latitude, coords?.longitude)
          if (!city) {
            setError('Could not resolve your location to a city.')
            return
          }
          const normalizedCity = {
            id: `${city?.lat}-${city?.lon}`,
            name: city?.name,
            state: city?.state,
            country: city?.country,
            lat: city?.lat,
            lon: city?.lon,
          }
          setSelectedCity(normalizedCity)
          addRecentSearch(city?.name ?? '')
        } catch (geoError) {
          setError(geoError?.message ?? 'Unable to resolve geolocation city.')
        }
      },
      () => setError('Unable to access your location. Please check browser permissions.'),
    )
  }

  useEffect(() => {
    if (!selectedCity?.lat || !selectedCity?.lon) return

    async function loadBundle() {
      setLoading(true)
      try {
        const bundle = await getWeatherBundle({
          lat: selectedCity?.lat,
          lon: selectedCity?.lon,
          unit,
        })
        setWeatherBundle(bundle)
      } catch (loadError) {
        setError(loadError?.message ?? 'Failed to load weather data.')
      } finally {
        setLoading(false)
      }
    }

    loadBundle()
    const refreshTimer = setInterval(loadBundle, 60000)
    return () => clearInterval(refreshTimer)
  }, [selectedCity, setError, setLoading, setWeatherBundle, unit])

  if (!selectedCity) {
    return (
      <div className="glass-panel rounded-3xl p-8 text-center text-slate-200">
        Search for a city or enable location to see your weather dashboard.
        <div className="mt-4">
          <button
            type="button"
            onClick={requestGeolocation}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/30 px-4 py-2 text-sm text-white"
          >
            <MapPinned size={16} />
            Use Current Location
          </button>
        </div>
      </div>
    )
  }

  if (loading) return <SkeletonLoader />
  if (error) return <ErrorMessage message={error} />
  if (!weatherBundle?.current || !weatherBundle?.forecast) {
    return <div className="glass-panel rounded-2xl p-6 text-slate-200">No weather data available.</div>
  }

  const current = weatherBundle?.current
  const airQuality = weatherBundle?.airQuality
  const hourly = transformedForecast?.hourly ?? []
  const daily = transformedForecast?.daily ?? []
  const currentForecast = transformedForecast?.currentForecast

  return (
    <div className="space-y-4">
      <WeatherCard
        current={current}
        unit={unit}
        rainChance={currentForecast?.pop ?? 0}
        isFavorite={favorites?.some((city) => city?.id === selectedCity?.id)}
        onToggleFavorite={() => toggleFavorite(selectedCity)}
      />
      <WeatherHighlights current={current} unit={unit} />
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <WeatherChart title="Temperature Trend" hourly={hourly} dataKey="temp" color="#67e8f9" />
        </div>
        <AQICard aqiData={airQuality} />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="glass-panel rounded-2xl p-4">
          <Sunrise size={18} className="text-amber-300" />
          <p className="mt-2 text-xs text-slate-300">Sunrise</p>
          <p className="text-lg font-semibold text-white">{formatDateTime(current?.sys?.sunrise ?? 0, 'hh:mm A')}</p>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <Sunset size={18} className="text-orange-300" />
          <p className="mt-2 text-xs text-slate-300">Sunset</p>
          <p className="text-lg font-semibold text-white">{formatDateTime(current?.sys?.sunset ?? 0, 'hh:mm A')}</p>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <Eye size={18} className="text-cyan-300" />
          <p className="mt-2 text-xs text-slate-300">Visibility</p>
          <p className="text-lg font-semibold text-white">{Math.round(Number(current?.visibility ?? 0) / 1000)} km</p>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <Radiation size={18} className="text-fuchsia-300" />
          <p className="mt-2 text-xs text-slate-300">UV Index</p>
          <p className="text-lg font-semibold text-white">N/A on free tier</p>
        </div>
      </div>
      <div className="glass-panel rounded-2xl p-4">
        <p className="mb-2 text-sm font-semibold text-white">Weather Alerts</p>
        <p className="text-sm text-slate-300">
          Detailed weather alerts are unavailable from the free `/forecast` response.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {daily?.length ? (
          daily.map((day) => <ForecastCard key={day?.dt} day={day} unit={unit} />)
        ) : (
          <div className="glass-panel col-span-full rounded-2xl p-4 text-sm text-slate-300">No daily forecast available.</div>
        )}
      </div>
    </div>
  )
}

export default HomeDashboard
