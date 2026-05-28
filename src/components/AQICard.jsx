import { Wind } from 'lucide-react'
import { getAQILabel } from '../utils/weatherUtils'

function AQICard({ aqiData }) {
  const aqi = aqiData?.list?.[0]?.main?.aqi ?? 0
  const label = getAQILabel(aqi)

  const toneMap = {
    Good: 'text-emerald-300',
    Fair: 'text-lime-300',
    Moderate: 'text-amber-300',
    Poor: 'text-orange-300',
    'Very Poor': 'text-rose-300',
  }

  return (
    <div className="glass-panel-strong panel-hover rounded-2xl p-5">
      <div className="mb-3 flex items-center gap-2 text-slate-200">
        <Wind size={18} className="text-cyan-300" />
        <span className="text-sm font-medium">Climate Insights: AQI</span>
      </div>
      <p className="text-4xl font-bold text-white">{aqi || '--'}</p>
      <p className={`mt-1 text-sm ${toneMap[label] ?? 'text-slate-300'}`}>{label}</p>
      <div className="mt-4 h-2 rounded-full bg-slate-800/70">
        <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-rose-400" style={{ width: `${Math.min(100, (aqi / 5) * 100)}%` }} />
      </div>
    </div>
  )
}

export default AQICard

