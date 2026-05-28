function SkeletonLoader() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="glass-panel relative h-32 overflow-hidden rounded-2xl">
          <div className="absolute inset-0 animate-pulse bg-white/5" />
          <div className="absolute -inset-y-2 -left-10 w-1/3 animate-[drift_2.2s_linear_infinite] bg-gradient-to-r from-transparent via-cyan-300/25 to-transparent" />
        </div>
      ))}
    </div>
  )
}

export default SkeletonLoader

