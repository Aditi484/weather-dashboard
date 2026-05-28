import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useWeatherStore = create(
  persist(
    (set, get) => ({
      theme: 'dark',
      unit: 'metric',
      favorites: [],
      recentSearches: [],
      selectedCity: null,
      weatherBundle: null,
      loading: false,
      error: '',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === 'dark' ? 'light' : 'dark' }),
      toggleUnit: () =>
        set({
          unit: get().unit === 'metric' ? 'imperial' : 'metric',
        }),
      setSelectedCity: (city) => set({ selectedCity: city }),
      setWeatherBundle: (weatherBundle) => set({ weatherBundle, error: '' }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      addRecentSearch: (query) =>
        set((state) => {
          if (!query?.trim()) return state
          const next = [query, ...state.recentSearches.filter((item) => item !== query)]
          return { recentSearches: next.slice(0, 8) }
        }),
      toggleFavorite: (city) =>
        set((state) => {
          const exists = state.favorites.some((item) => item.id === city.id)
          return {
            favorites: exists
              ? state.favorites.filter((item) => item.id !== city.id)
              : [...state.favorites, city],
          }
        }),
    }),
    {
      name: 'weather-dashboard-store',
      partialize: (state) => ({
        theme: state.theme,
        unit: state.unit,
        favorites: state.favorites,
        recentSearches: state.recentSearches,
      }),
    },
  ),
)
