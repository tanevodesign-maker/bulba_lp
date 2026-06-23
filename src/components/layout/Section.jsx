import Container from './Container'

/**
 * Section — vertical rhythm primitive.
 * Owns the page's consistent top/bottom spacing and optional background
 * tone so individual sections never hand-roll padding.
 *
 * tone: 'surface' (default) | 'surface-2' (sunken) | 'card' (white band)
 * size: 'sm' | 'md' (default) | 'lg'
 */
const TONES = {
  surface: 'bg-surface',
  'surface-2': 'bg-surface-2',
  card: 'bg-card',
}

const SIZES = {
  sm: 'py-12 sm:py-16',
  md: 'py-20 sm:py-28',
  lg: 'py-24 sm:py-36',
}

export default function Section({
  id,
  tone = 'surface',
  size = 'md',
  className = '',
  containerClassName = '',
  children,
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 ${TONES[tone]} ${SIZES[size]} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
