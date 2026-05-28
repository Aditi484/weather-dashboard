function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="inline-flex items-center gap-2 text-sm text-slate-100"
      aria-label={label}
    >
      <span>{label}</span>
      <span className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-cyan-500' : 'bg-slate-500'}`}>
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${checked ? 'left-5' : 'left-0.5'}`}
        />
      </span>
    </button>
  )
}

export default ToggleSwitch
