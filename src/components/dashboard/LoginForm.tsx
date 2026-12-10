import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { configured, supabase } from '../../lib/supabase'

export function LoginForm() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  if (!configured)
    return (
      <p className="setup-notice" role="status">
        Conexão não configurada. Defina as variáveis de ambiente para habilitar o acesso.
      </p>
    )
  return (
    <form
      className="login-form"
      aria-label="Login do painel"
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
              error.code === 'email_not_confirmed'
                ? 'Confirme seu e-mail pelo link enviado pelo Supabase antes de entrar.'
                : error.code === 'invalid_credentials'
                  ? 'E-mail ou senha incorretos. Confira seus dados e tente novamente.'
                  : error.status === 429
                    ? 'Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.'
                    : 'Não foi possível entrar. Verifique sua conexão e tente novamente.',
            )
        } catch {
          setError('Falha de conexão. Verifique sua rede e tente novamente.')
        } finally {
          setPending(false)
        }
      }}
    >
      <label htmlFor="login-email">E-mail</label>
      <input
        id="login-email"
        name="email"
        type="email"
        required
        autoComplete="username"
        placeholder="Seu e-mail de acesso"
        autoFocus
        disabled={pending}
      />
      <label htmlFor="login-password">Senha</label>
      <input
        id="login-password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        placeholder="Sua senha"
        disabled={pending}
      />
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <button className="button primary" disabled={pending} type="submit">
        {pending ? 'Entrando…' : 'Entrar no painel'}
        <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p className="login-session-note">
        Sua sessão fica ativa nesta aba. Ao recarregar a página, entre novamente.
      </p>
    </form>
  )
}
