import { useState } from 'react'

/**
 * Bloque visual opcional para producción.
 * Si la imagen existe, la muestra. Si no existe, muestra un arte abstracto limpio
 * sin textos de maqueta ni rutas visibles.
 */
export default function CoreVisual({ src, alt = '', className = '', variant = 'default' }) {
  const [ok, setOk] = useState(Boolean(src))

  return (
    <div className={`core-visual core-visual--${variant} ${className}`.trim()}>
      {src && ok ? (
        <img src={src} alt={alt} onError={() => setOk(false)} />
      ) : (
        <div className="core-visual__fallback" aria-hidden="true">
          <span className="core-orb core-orb--one" />
          <span className="core-orb core-orb--two" />
          <span className="core-orb core-orb--three" />
          <span className="core-card core-card--one">
            <i />
            <b />
            <small />
          </span>
          <span className="core-card core-card--two">
            <i />
            <b />
            <small />
          </span>
          <svg className="core-wave" viewBox="0 0 360 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 130C68 54 106 52 153 105C198 155 242 144 342 36" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
            <path d="M292 35H342V84" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  )
}
