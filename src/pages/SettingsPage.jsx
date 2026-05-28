import ToggleSwitch from '../components/ToggleSwitch'
import ThemeSwitcher from '../components/ThemeSwitcher'
import { useWeatherStore } from '../store/weatherStore'

function SettingsPage() {
  const unit = useWeatherStore((state) => state.unit)
  const toggleUnit = useWeatherStore((state) => state.toggleUnit)

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="glass-panel-strong panel-hover rounded-2xl p-6">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">Experience</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Interface Preferences</h2>
        <p className="mt-1 text-sm soft-text">Tune your climate analytics environment.</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ToggleSwitch
            checked={unit === 'imperial'}
            onChange={toggleUnit}
            label={`Temperature Unit: ${unit === 'metric' ? 'Celsius' : 'Fahrenheit'}`}
          />
          <ThemeSwitcher />
        </div>
      </div>

      <div className="glass-panel panel-hover rounded-2xl p-6">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-200">About NimbusIQ</h3>
        <p className="mt-3 text-sm soft-text">
          NimbusIQ is a premium weather intelligence cockpit with responsive design, real-time data, and analytics-first visuals.
        </p>
      </div>
    </div>
  )
}

export default SettingsPage

