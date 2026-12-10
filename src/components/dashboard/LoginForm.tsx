import { useState } from 'react'
import { ArrowRight, LockKeyhole } from 'lucide-react'
import { configured, supabase } from '../../lib/supabase'

export function LoginForm() {
  const [expanded, setExpanded] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  return (
    <div className="login-state">
      <span className="empty-icon">
        <LockKeyhole size={25} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <h3>Seus dados, em um só lugar.</h3>
      <p>
        Entre com sua conta autorizada para acompanhar
        <br className="desktop-break" /> as estatísticas reais do site.
      </p>
      {!configured ? (
        <div className="setup-notice">
          Conexão não configurada. Defina as variáveis de ambiente para habilitar o acesso.
        </div>
      ) : !expanded ? (
        <button className="button primary" type="button" onClick={() => setExpanded(true)}>
          Acessar o painel <ArrowRight size={16} aria-hidden="true" />
        </button>
      ) : (
        <form
          className="login-form"
          onSubmit={async (event) => {
            event.preventDefault()
            setPending(true)
            setError('')
            const form = new FormData(event.currentTarget)
            try {
              const { error } = await supabase!.auth.signInWithPassword({
                email: String(form.get('email')).trim(),
                password: String(form.get('password')),
              })
              if (error)
                setError(
                  error.status === 429
                    ? 'Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.'
                    : 'Não foi possível entrar. Confira suas credenciais e a disponibilidade da conexão.',
                )
            } catch {
              setError('Falha de conexão. Verifique sua rede e tente novamente.')
            } finally {
              setPending(false)
            }
          }}
        >
          <label>
            E-mail
            <input
              name="email"
              type="email"
              required
              autoComplete="username"
              placeholder="Seu e-mail de acesso"
              autoFocus
            />
          </label>
          <label>
            Senha
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Sua senha"
            />
          </label>
          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}
          <button className="button primary" disabled={pending} type="submit">
            {pending ? 'Entrando…' : 'Entrar com segurança'}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <button
            className="text-button"
            type="button"
            onClick={() => {
              setExpanded(false)
              setError('')
            }}
          >
            Voltar
          </button>
        </form>
      )}
      <span className="login-note">
        <LockKeyhole size={11} aria-hidden="true" /> Acesso restrito · Dados protegidos pelo
        Supabase
      </span>
    </div>
  )
}
