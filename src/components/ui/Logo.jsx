/**
 * Logo del Core Bancario.
 * Solo presentación visual: no afecta rutas, hooks, servicios ni lógica.
 */
export default function Logo({ size = 44, wordmark = true, variant = 'dark' }) {
  const textColor = variant === 'light' ? '#ffffff' : '#2a1633'
  const subColor = variant === 'light' ? 'rgba(255,255,255,.82)' : '#7b667f'
  const nameSize = Math.round(size * 0.42)
  const subSize = Math.max(9, Math.round(size * 0.19))

  return (
    <span className="brand-logo" style={{ '--logo-size': `${size}px` }}>
      <img
        className="brand-logo__mark"
        src="/assets/core/alfin-logo.png"
        width={size}
        height={size}
        alt="Alfin Banco"
        loading="eager"
      />

      {wordmark && (
        <span className="brand-logo__text" style={{ lineHeight: 1.04 }}>
          <span
            style={{
              fontWeight: 900,
              fontSize: nameSize,
              color: textColor,
              letterSpacing: '-0.7px',
            }}
          >
            Alfin Core
          </span>
          <span
            style={{
              fontSize: subSize,
              fontWeight: 800,
              color: subColor,
              letterSpacing: '1.35px',
            }}
          >
            BANCA INTERNA
          </span>
        </span>
      )}
    </span>
  )
}
