/**
 * Card — surface container for grouped content.
 * `interactive` adds hover lift + shadow for clickable cards.
 */
export default function Card({
  as: Tag = 'div',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const base =
    'rounded-card bg-card border border-line p-6 sm:p-8 shadow-card ' +
    'transition-all duration-300 ease-[var(--ease-out-soft)]'
  const hover = interactive
    ? 'hover:-translate-y-1 hover:shadow-card-hover hover:border-line/60 cursor-pointer'
    : ''
  return (
    <Tag className={`${base} ${hover} ${className}`} {...props}>
      {children}
    </Tag>
  )
}
