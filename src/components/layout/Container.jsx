/**
 * Container — the single source of truth for horizontal page rails.
 * Centers content, caps width, and applies responsive gutters.
 * Every section pipes its content through this so alignment is consistent.
 */
export default function Container({ as: Tag = 'div', className = '', children }) {
  return (
    <Tag className={`mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </Tag>
  )
}
