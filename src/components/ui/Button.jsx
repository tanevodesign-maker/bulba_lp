/**
 * Button — single button/link primitive with variants + sizes.
 * Renders an <a> when `href` is passed, otherwise a <button>.
 */
const BASE =
  'inline-flex items-center justify-center gap-2 rounded-pill font-medium ' +
  'transition-all duration-200 ease-[var(--ease-out-soft)] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]'

const VARIANTS = {
  primary:
    'bg-brand text-surface hover:bg-brand-hover shadow-[0_1px_2px_rgba(28,26,23,0.2)] hover:-translate-y-0.5',
  secondary:
    'bg-card text-ink border border-line hover:border-ink/30 hover:-translate-y-0.5 shadow-card',
  ghost:
    'bg-transparent text-ink hover:bg-ink/5',
}

const SIZES = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-base',
}

export default function Button({
  as,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const cls = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`
  const Tag = as || (href ? 'a' : 'button')
  return (
    <Tag href={href} className={cls} {...props}>
      {children}
    </Tag>
  )
}
