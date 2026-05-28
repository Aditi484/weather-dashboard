import { Heart, Home, Settings, Wind, CloudSun, Sparkles, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const navItems = [
  { to: '/', label: 'Overview', icon: Home },
  { to: '/forecast', label: 'Trends', icon: CloudSun },
  { to: '/air-quality', label: 'Air Quality', icon: Wind },
  { to: '/saved-cities', label: 'Watchlist', icon: Heart },
  { to: '/settings', label: 'Preferences', icon: Settings },
]

function Sidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-950/45 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-label="Close sidebar overlay"
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : -320 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="glass-panel-strong fixed inset-y-4 left-3 z-40 w-72 p-4 lg:sticky lg:top-4 lg:block lg:h-[calc(100vh-2rem)] lg:w-72 lg:translate-x-0"
      >
        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Climate OS</p>
            <p className="text-xl font-bold text-white">NimbusIQ</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl p-2 text-slate-300 lg:hidden" aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <div className="mb-6 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-3 text-xs text-cyan-100">
          <div className="mb-1 flex items-center gap-2 font-semibold">
            <Sparkles size={14} />
            Weather Intelligence
          </div>
          Adaptive forecast analytics and environmental trend signals.
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition panel-hover ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-400/25 to-indigo-400/25 text-white ring-1 ring-cyan-300/40'
                    : 'soft-text hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <item.icon size={16} className="transition group-hover:scale-110" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </motion.aside>
    </>
  )
}

export default Sidebar

