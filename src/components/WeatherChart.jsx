import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { formatDateTime } from '../utils/weatherUtils'

function WeatherChart({ hourly = [], dataKey = 'temp', color = '#67e8f9', title }) {
  const safeHourly = Array.isArray(hourly) ? hourly : []

  const chartData = safeHourly.slice(0, 12).map((item) => ({
    time: formatDateTime(item?.dt ?? 0, 'HH:mm'),
    temp: Math.round(Number(item?.temp ?? 0)),
    pop: Math.round(Number(item?.pop ?? 0) * 100),
    humidity: Number(item?.humidity ?? 0),
    wind: Math.round(Number(item?.wind_speed ?? 0)),
  }))

  return (
    <div className="glass-panel rounded-2xl p-5">
      <h3 className="mb-4 text-sm font-semibold text-slate-100">{title}</h3>
      {!chartData.length ? (
        <div className="flex h-52 items-center justify-center text-sm text-slate-300">No chart data available.</div>
      ) : (
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={`gradientFill-${dataKey}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="time" stroke="#cbd5e1" />
              <Tooltip />
              <Area type="monotone" dataKey={dataKey} stroke={color} fill={`url(#gradientFill-${dataKey})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

export default WeatherChart
