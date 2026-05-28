function ErrorMessage({ message }) {
  return (
    <div className="glass-panel rounded-2xl border border-rose-300/40 bg-rose-500/10 p-4 text-sm text-rose-200">
      {message}
    </div>
  )
}

export default ErrorMessage
