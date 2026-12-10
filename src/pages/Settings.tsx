import { Database, ExternalLink, LockKeyhole, ShieldCheck } from 'lucide-react'
import { configured } from '../lib/supabase'

export function Settings() {
  return (
    <section className="panel settings-panel">
      <div className="panel-heading">
        <div>
          <h2>Conexão e segurança</h2>
          <p>Configurações do ambiente de consulta</p>
        </div>
        <ShieldCheck size={21} className="heading-icon" />
      </div>
      <div className="settings-content">
        <div className="settings-status">
          <Database size={22} />
          <div>
            <h3>{configured ? 'Supabase configurado' : 'Configuração necessária'}</h3>
            <p>
              {configured
                ? 'A conexão será validada ao consultar com uma conta autorizada.'
                : 'Defina a URL e a chave publicável em seu ambiente local.'}
            </p>
          </div>
        </div>
        <dl>
          <div>
            <dt>Projeto</dt>
            <dd>eldmecwhpuenhdjyebfy</dd>
          </div>
          <div>
            <dt>Modo de acesso</dt>
            <dd>Somente leitura</dd>
          </div>
          <div>
            <dt>Fuso horário</dt>
            <dd>America/Sao_Paulo</dd>
          </div>
          <div>
            <dt>Idioma</dt>
            <dd>Português do Brasil</dd>
          </div>
          <div>
            <dt>Sessão</dt>
            <dd>Em memória, sem persistência entre recarregamentos</dd>
          </div>
        </dl>
        <div className="settings-explanation">
          <LockKeyhole size={20} />
          <div>
            <h3>A autorização é gerenciada no Supabase</h3>
            <p>
              Use uma conta existente autorizada pelo administrador. Este painel não cria usuários,
              não altera permissões e não modifica os dados de origem.
            </p>
          </div>
        </div>
        <a
          className="button secondary"
          href="https://supabase.com/dashboard/project/eldmecwhpuenhdjyebfy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir projeto Supabase <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
