import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Loader from '../components/Loader'
import ErrorBoundary from '../components/ErrorBoundary'
import AppLayout from '../layouts/AppLayout'

const HomeDashboard = lazy(() => import('../pages/HomeDashboard'))
const ForecastDetails = lazy(() => import('../pages/ForecastDetails'))
const AirQualityPage = lazy(() => import('../pages/AirQualityPage'))
const SavedCitiesPage = lazy(() => import('../pages/SavedCitiesPage'))
const SettingsPage = lazy(() => import('../pages/SettingsPage'))

function AppRoutes() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomeDashboard />} />
            <Route path="/forecast" element={<ForecastDetails />} />
            <Route path="/air-quality" element={<AirQualityPage />} />
            <Route path="/saved-cities" element={<SavedCitiesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}

export default AppRoutes
