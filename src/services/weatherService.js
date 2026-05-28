import axios from 'axios'
import { API_CONFIG } from './apiConfig'

const apiKey = import.meta.env.VITE_WEATHER_API_KEY

if (!apiKey) {
  console.warn('VITE_WEATHER_API_KEY is missing in .env')
}

const weatherApi = axios.create({
  baseURL: API_CONFIG.WEATHER_BASE_URL,
  timeout: 10000,
})

const geoApi = axios.create({
  baseURL: API_CONFIG.GEO_BASE_URL,
  timeout: 10000,
})

const mapError = (error) => {
  console.error('Weather API Error:', error)

  if (error.response?.status === 401) {
    return 'Invalid API key. Please check your OpenWeatherMap configuration.'
  }

  if (error.response?.status === 404) {
    return 'Location not found.'
  }

  if (error.code === 'ECONNABORTED') {
    return 'Request timed out. Please try again.'
  }

  return 'Unable to fetch weather data right now.'
}

export async function searchCities(query) {
  try {
    const { data } = await geoApi.get('/direct', {
      params: {
        q: query,
        limit: 5,
        appid: apiKey,
      },
    })

    return data.map((city, index) => ({
      id: `${city.lat}-${city.lon}-${index}`,
      name: city.name,
      state: city.state,
      country: city.country,
      lat: city.lat,
      lon: city.lon,
    }))
  } catch (error) {
    throw new Error(mapError(error), { cause: error })
  }
}

export async function getCityByCoords(lat, lon) {
  try {
    const { data } = await geoApi.get('/reverse', {
      params: {
        lat,
        lon,
        limit: 1,
        appid: apiKey,
      },
    })

    return data?.[0]
  } catch (error) {
    throw new Error(mapError(error), { cause: error })
  }
}

export async function getWeatherBundle({
  lat,
  lon,
  unit = 'metric',
}) {
  try {
    const params = {
      lat,
      lon,
      units: unit,
      appid: apiKey,
    }

    const [currentRes, forecastRes, airRes] = await Promise.all([
      weatherApi.get('/weather', {
        params,
      }),

      weatherApi.get('/forecast', {
        params,
      }),

      weatherApi.get('/air_pollution', {
        params: {
          lat,
          lon,
          appid: apiKey,
        },
      }),
    ])

    return {
      current: currentRes.data,
      forecast: forecastRes.data,
      airQuality: airRes.data,
    }
  } catch (error) {
    throw new Error(mapError(error), { cause: error })
  }
}