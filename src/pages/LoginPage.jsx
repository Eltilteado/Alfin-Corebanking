import { Navigate } from 'react-router-dom'
import { ArrowLeft, Building2, Phone, ShieldCheck, UsersRound } from 'lucide-react'
import { useAuth } from '../hooks/useAuth.js'
import LoginForm from '../components/forms/LoginForm.jsx'
import Logo from '../components/ui/Logo.jsx'

export default function LoginPage() {
  const { isAuthenticated, loading, error, iniciarSesion } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="login-wrap login-wrap--core login-wrap--agency">
      <div className="login-shell login-shell--agency">
        <section className="login-card login-card--modern login-card--agency">
          <div className="login-card__top">
            <div className="login-card__brand login-card__brand--agency">
              <span className="login-card__logo-box">
                <Logo size={78} wordmark={false} />
              </span>
              <div>
                <span className="login-card__eyebrow">Alfin Banco</span>
                <strong>Core Banking</strong>
                <small>Portal interno</small>
              </div>
            </div>

            <span className="login-worker-badge">
              <UsersRound size={15} strokeWidth={2.5} /> Acceso para colaboradores
            </span>
          </div>

          <div className="login-card__middle">
            <span className="login-secure login-secure--agency">
              <ShieldCheck size={15} strokeWidth={2.5} /> Conexión protegida
            </span>
            <h1>¡Bienvenido!</h1>
            <p>Portal exclusivo para el personal autorizado.</p>
            <LoginForm onSubmit={iniciarSesion} loading={loading} error={error} />
          </div>

          <div className="login-card__footer">
            <span><ArrowLeft size={14} /> Volver al inicio</span>
            <span><Phone size={14} /> Contáctanos</span>
          </div>
        </section>

        <section className="login-showcase login-showcase--agency" aria-hidden="true">
          <div className="login-showcase__shade" />
          <div className="login-showcase__content login-showcase__content--agency">
            <span className="pill pill--light"><Building2 size={14} /> Plataforma interna Alfin</span>
            <h1>Gestión bancaria segura para créditos, riesgo y cartera.</h1>
            <p>
              Administra solicitudes, evaluaciones, aprobaciones y recuperaciones desde un entorno moderno sin alterar la conexión con el backend.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
