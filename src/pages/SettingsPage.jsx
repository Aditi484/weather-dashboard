import ToggleSwitch from '../components/ToggleSwitch'
import { useWeatherStore } from '../store/weatherStore'

function SettingsPage() {
  const unit = useWeatherStore((state) => state.unit)
  const toggleUnit = useWeatherStore((state) => state.toggleUnit)

  return (
    <div className="glass-panel rounded-2xl p-6">
      <h2 className="mb-4 text-lg font-semibold text-white">Settings</h2>
      <div className="space-y-4">
        <ToggleSwitch
          checked={unit === 'imperial'}
          onChange={toggleUnit}
          label={`Temperature Unit: ${unit === 'metric' ? 'Celsius' : 'Fahrenheit'}`}
        />
      </div>
    </div>
  )
}

export default SettingsPage
