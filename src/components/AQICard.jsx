import { Wind } from 'lucide-react'
import { getAQILabel } from '../utils/weatherUtils'

function AQICard({ aqiData }) {
  const aqi = aqiData?.list?.[0]?.main?.aqi ?? 0

  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="mb-2 flex items-center gap-2 text-slate-200">
        <Wind size={18} />
        Air Quality Index
      </div>
      <p className="text-3xl font-bold text-white">{aqi || '--'}</p>
      <p className="text-sm text-slate-300">{getAQILabel(aqi)}</p>
    </div>
  )
}

export default AQICard
