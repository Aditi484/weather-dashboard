function SkeletonLoader() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="glass-panel h-28 animate-pulse rounded-2xl" />
      ))}
    </div>
  )
}

export default SkeletonLoader
