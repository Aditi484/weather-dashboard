import dayjs from 'dayjs'
import { Menu } from 'lucide-react'
import SearchBar from './SearchBar'
import ThemeSwitcher from './ThemeSwitcher'

function Navbar({ searchValue, onSearchChange, suggestions, onSelectSuggestion, now, onOpenSidebar }) {
  const hour = dayjs(now).hour()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <header className="glass-panel-strong sticky top-2 z-20 mb-6 flex flex-col gap-4 p-4 md:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">NimbusIQ Workspace</p>
          <h1 className="text-lg font-semibold text-white md:text-xl">{greeting}, climate strategist.</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-xl lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={18} />
          </button>
          <ThemeSwitcher />
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <SearchBar
          value={searchValue}
          onChange={onSearchChange}
          suggestions={suggestions}
          onSelect={onSelectSuggestion}
        />
        <div className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-right text-xs soft-text">
          <p>{dayjs(now).format('ddd, DD MMM YYYY')}</p>
          <p className="font-semibold text-white">{dayjs(now).format('hh:mm:ss A')}</p>
        </div>
      </div>
    </header>
  )
}

export default Navbar

