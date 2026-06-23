/**
 * Placeholder — neutral filler that keeps the layout looking intentional
 * before real content/imagery exists. Swap these out section by section.
 *
 * `lines`  → renders skeleton text bars
 * `media`  → renders a soft framed media box (use `aspect` for ratio)
 */
export function PlaceholderText({ lines = 3, className = '' }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 rounded-pill bg-ink/10"
          style={{ width: `${100 - i * (60 / lines)}%` }}
        />
      ))}
    </div>
  )
}

export function PlaceholderMedia({ aspect = 'aspect-video', label = 'Content', className = '' }) {
  return (
    <div
      className={`${aspect} w-full overflow-hidden rounded-card border border-dashed border-line
        bg-surface-2 flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <span className="text-xs font-medium uppercase tracking-widest text-ink-muted">
        {label}
      </span>
    </div>
  )
}
