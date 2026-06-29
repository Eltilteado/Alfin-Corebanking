import { useState } from 'react'
import { ArrowLeft, ArrowRight, Lock, Phone, ShieldCheck, User, UsersRound } from 'lucide-react'
import Logo from '../components/ui/Logo.jsx'
import { useAuth } from '../hooks/useAuth.js'
import '../styles/home.css'

export default function HomePage() {
  const { loading, error, iniciarSesion } = useAuth()
  const [dni, setDni] = useState('')
  const [password, setPassword] = useState('')
  const [olvido, setOlvido] = useState(false)

  function submit(e) {
    e.preventDefault()
    iniciarSesion(dni.trim(), password)
  }

  return (
    <main className="core-access" aria-label="Acceso al Core Bancario Alfin">
      <aside className="core-access__panel">
        <div className="core-access__top">
          <div className="core-access__brand">
            <Logo size={118} wordmark={false} />
            <span>Alfin Core</span>
            <strong>BANCA INTERNA</strong>
          </div>

          <span className="core-access__badge">
            <UsersRound size={15} strokeWidth={2.5} /> Acceso para colaboradores
          </span>
        </div>

        <section className="core-access__body">
          <h1>¡Bienvenido!</h1>
          <p>Portal exclusivo para colaboradores internos</p>

          <form className="core-access__form" onSubmit={submit}>
            <div className="core-access__field">
              <label htmlFor="dni">Usuario</label>
              <div className="core-access__input">
                <User size={17} strokeWidth={2.4} />
                <input
                  id="dni"
                  type="text"
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  placeholder="Ej. asesor1, gerencia1"
                  autoComplete="username"
                  autoFocus
                  required
                />
              </div>
            </div>

            <div className="core-access__field">
              <label htmlFor="pwd">Contraseña</label>
              <div className="core-access__password-row">
                <div className="core-access__input core-access__input--password">
                  <Lock size={17} strokeWidth={2.4} />
                  <input
                    id="pwd"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingresa tu contraseña"
                    autoComplete="current-password"
                    required
                  />
                </div>
                <button className="core-access__submit" type="submit" disabled={loading} aria-label="Ingresar al Core">
                  <ArrowRight size={25} strokeWidth={2.7} />
                </button>
              </div>
            </div>

            <div className="core-access__hint">
              <ShieldCheck size={14} strokeWidth={2.4} /> Acceso restringido — Solo roles: Asesor, Riesgos, Comité, Gerencia, Admin
            </div>

            {olvido && (
              <div className="core-access__notice">
                Solicita el restablecimiento con el administrador de tu agencia.
              </div>
            )}
            {error && <div className="core-access__error">{error}</div>}
          </form>

          <div className="core-access__divider">
            <span>¿Problemas de acceso?</span>
          </div>

          <button type="button" className="core-access__secondary" onClick={() => setOlvido((value) => !value)}>
            <ShieldCheck size={17} strokeWidth={2.4} /> Recuperar acceso <ArrowRight size={16} />
          </button>
        </section>

        <footer className="core-access__footer">
          <span><ArrowLeft size={15} /> Volver al inicio</span>
          <span><Phone size={15} /> Contáctanos</span>
        </footer>
      </aside>

      <section className="core-access__photo" aria-hidden="true">
        <div className="core-access__photo-overlay" />
      </section>
    </main>
  )
}
