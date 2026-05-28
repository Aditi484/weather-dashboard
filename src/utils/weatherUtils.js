import dayjs from 'dayjs'

export const formatTemp = (temp, unit) => {
  const value = Number.isFinite(Number(temp)) ? Math.round(Number(temp)) : '--'
  return `${value}${unit === 'metric' ? 'C' : 'F'}`
}

export const formatDateTime = (timestamp, format = 'ddd, D MMM HH:mm') =>
  dayjs.unix(timestamp).format(format)

export const getWindDirection = (deg = 0) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  return dirs[Math.round(deg / 45) % 8]
}

export const getAQILabel = (aqi) => {
  const labels = {
    1: 'Good',
    2: 'Fair',
    3: 'Moderate',
    4: 'Poor',
    5: 'Very Poor',
  }
  return labels[aqi] ?? 'Unknown'
}

export const getWeatherGradient = (condition = '') => {
  const value = condition.toLowerCase()
  if (value.includes('rain')) return 'from-sky-700 via-blue-700 to-slate-900'
  if (value.includes('cloud')) return 'from-slate-600 via-slate-700 to-slate-950'
  if (value.includes('clear')) return 'from-cyan-500 via-blue-600 to-indigo-900'
  if (value.includes('storm')) return 'from-indigo-700 via-slate-900 to-black'
  return 'from-cyan-700 via-blue-800 to-slate-950'
}

const toNumber = (value, fallback = 0) => {
  const num = Number(value)
  return Number.isFinite(num) ? num : fallback
}

export const getHourlyForecast = (forecast, limit = 12) => {
  const list = Array.isArray(forecast?.list) ? forecast.list : []
  return list.slice(0, limit).map((item) => ({
    dt: item?.dt ?? 0,
    temp: toNumber(item?.main?.temp),
    temp_min: toNumber(item?.main?.temp_min),
    temp_max: toNumber(item?.main?.temp_max),
    pop: toNumber(item?.pop),
    humidity: toNumber(item?.main?.humidity),
    wind_speed: toNumber(item?.wind?.speed),
    weather: item?.weather ?? [],
  }))
}

export const getCurrentForecast = (forecast) => {
  const first = Array.isArray(forecast?.list) ? forecast.list[0] : null
  return {
    dt: first?.dt ?? 0,
    temp: toNumber(first?.main?.temp, null),
    temp_min: toNumber(first?.main?.temp_min, null),
    temp_max: toNumber(first?.main?.temp_max, null),
    pop: toNumber(first?.pop, 0),
    humidity: toNumber(first?.main?.humidity, null),
    weather: first?.weather ?? [],
  }
}

export const getDailyForecast = (forecast, limit = 7) => {
  const list = Array.isArray(forecast?.list) ? forecast.list : []
  if (!list.length) return []

  const grouped = list.reduce((acc, item) => {
    const key = dayjs.unix(item?.dt ?? 0).format('YYYY-MM-DD')
    if (!acc[key]) acc[key] = []
    acc[key].push(item)
    return acc
  }, {})

  return Object.values(grouped)
    .slice(0, limit)
    .map((entries) => {
      const safeEntries = Array.isArray(entries) ? entries : []
      const middayEntry =
        safeEntries.find((entry) => dayjs.unix(entry?.dt ?? 0).hour() >= 12 && dayjs.unix(entry?.dt ?? 0).hour() <= 15) ??
        safeEntries[Math.floor(safeEntries.length / 2)] ??
        safeEntries[0]

      const tempsMin = safeEntries.map((entry) => toNumber(entry?.main?.temp_min, Infinity))
      const tempsMax = safeEntries.map((entry) => toNumber(entry?.main?.temp_max, -Infinity))

      return {
        dt: middayEntry?.dt ?? 0,
        temp: {
          min: Math.min(...tempsMin),
          max: Math.max(...tempsMax),
        },
        pop: Math.max(...safeEntries.map((entry) => toNumber(entry?.pop, 0))),
        weather: middayEntry?.weather ?? safeEntries[0]?.weather ?? [],
      }
    })
}

export const formatForecastData = (forecast) => {
  const hourly = getHourlyForecast(forecast, 12)
  const daily = getDailyForecast(forecast, 7)
  const currentForecast = getCurrentForecast(forecast)

  return {
    hourly,
    daily,
    currentForecast,
    city: forecast?.city ?? null,
  }
}
