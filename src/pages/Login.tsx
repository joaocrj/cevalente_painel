import { LockKeyhole, ShieldCheck } from 'lucide-react'
import { LoginForm } from '../components/dashboard/LoginForm'

export function Login() {
  return (
    <div className="login-page">
      <section className="panel auth-panel" aria-labelledby="login-title">
        <div className="auth-heading">
          <span className="empty-icon">
            <LockKeyhole size={24} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <h1 id="login-title">Entrar no painel</h1>
          <p>Acesse as estatísticas do site com sua conta autorizada.</p>
        </div>
        <div className="auth-form-container">
          <LoginForm />
        </div>
        <div className="auth-footnote">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>Acesso protegido pelo Supabase · Somente leitura</span>
        </div>
      </section>
    </div>
  )
}
