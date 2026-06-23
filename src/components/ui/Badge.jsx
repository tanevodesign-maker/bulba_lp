/**
 * Badge — small pill label for eyebrow text, tags, status.
 */
export default function Badge({ className = '', children, ...props }) {
  return (
    <span
      className={
        'inline-flex items-center gap-1.5 rounded-pill border border-line bg-card ' +
        'px-3 py-1 text-xs font-medium tracking-wide text-ink-soft ' +
        className
      }
      {...props}
    >
      {children}
    </span>
  )
}
