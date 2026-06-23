import Badge from './Badge'

/**
 * SectionHeading — the standard eyebrow + title + subtitle block.
 * Centralises typographic hierarchy so every section's header matches.
 *
 * align: 'left' (default) | 'center'
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCenter = align === 'center'
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? 'items-center text-center mx-auto max-w-2xl' : 'items-start max-w-2xl'
      } ${className}`}
    >
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg leading-relaxed text-ink-soft text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  )
}
