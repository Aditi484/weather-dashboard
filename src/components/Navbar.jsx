import dayjs from 'dayjs'
import SearchBar from './SearchBar'
import ThemeSwitcher from './ThemeSwitcher'

function Navbar({ searchValue, onSearchChange, suggestions, onSelectSuggestion, now }) {
  return (
    <header className="sticky top-0 z-10 mb-6 flex flex-col gap-4 rounded-2xl bg-slate-900/40 p-3 backdrop-blur md:flex-row md:items-center md:justify-between">
      <SearchBar
        value={searchValue}
        onChange={onSearchChange}
        suggestions={suggestions}
        onSelect={onSelectSuggestion}
      />
      <div className="flex items-center gap-3">
        <div className="text-right text-xs text-slate-200">
          <p>{dayjs(now).format('ddd, DD MMM YYYY')}</p>
          <p className="font-semibold text-white">{dayjs(now).format('hh:mm:ss A')}</p>
        </div>
        <ThemeSwitcher />
      </div>
    </header>
  )
}

export default Navbar
