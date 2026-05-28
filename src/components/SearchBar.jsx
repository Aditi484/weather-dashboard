import { Search } from 'lucide-react'

function SearchBar({ value, onChange, suggestions = [], onSelect }) {
  return (
    <div className="relative w-full max-w-2xl">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-300" />
      <input
        value={value}
        onChange={(event) => onChange(event?.target?.value)}
        placeholder="Search city, region or country"
        className="glass-input h-11 w-full rounded-xl pl-10 pr-4 text-sm outline-none"
      />
      {suggestions?.length > 0 && (
        <ul className="glass-panel absolute top-12 z-30 max-h-56 w-full overflow-auto rounded-xl p-2">
          {suggestions.map((city) => (
            <li key={city?.id}>
              <button
                type="button"
                onClick={() => onSelect(city)}
                className="w-full rounded-lg px-3 py-2 text-left text-sm soft-text transition hover:bg-white/10 hover:text-white"
              >
                {city?.name}, {city?.state ? `${city.state}, ` : ''}
                {city?.country}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SearchBar

