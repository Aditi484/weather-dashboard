import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { motion } from 'framer-motion'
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel-strong panel-hover rounded-2xl p-5"
    >
      <h3 className="mb-4 text-sm font-semibold tracking-[0.12em] text-cyan-200">{title}</h3>
      {!chartData.length ? (
        <div className="flex h-56 items-center justify-center text-sm soft-text">No chart data available.</div>
      ) : (
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
              <defs>
                <linearGradient id={`gradientFill-${dataKey}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.9} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid rgba(148,163,184,0.35)',
                  background: 'rgba(15,23,42,0.82)',
                  color: '#e2e8f0',
                }}
                labelStyle={{ color: '#cbd5e1' }}
              />
              <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2.4} fill={`url(#gradientFill-${dataKey})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </motion.div>
  )
}

export default WeatherChart

