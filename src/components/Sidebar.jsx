import { Heart, Home, Settings, Wind, CloudSun } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/forecast', label: 'Forecast', icon: CloudSun },
  { to: '/air-quality', label: 'Air Quality', icon: Wind },
  { to: '/saved-cities', label: 'Saved Cities', icon: Heart },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function Sidebar() {
  return (
    <aside className="glass-panel sticky top-4 hidden h-[calc(100vh-2rem)] w-64 rounded-3xl p-4 lg:block">
      <p className="mb-6 px-3 text-lg font-semibold text-white">SkyCast Pro</p>
      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${isActive ? 'bg-white/20 text-white' : 'text-slate-200 hover:bg-white/10'}`
            }
          >
            <item.icon size={16} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
