import {
  BarChart3,
  ChevronRight,
  Database,
  FileBarChart,
  FileText,
  LayoutDashboard,
  Link2,
  MonitorSmartphone,
  Globe2,
  LockKeyhole,
  LogOut,
  Menu,
  Settings2,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { configured, supabase } from '../lib/supabase'

export type Page = 'overview' | 'contents' | 'sources' | 'devices' | 'location' | 'settings'
export const pageTitles: Record<Page, string> = {
  overview: 'Visão geral',
  contents: 'Conteúdos',
  sources: 'Origens de tráfego',
  devices: 'Dispositivos',
  location: 'Localização',
  settings: 'Configurações',
}
const navigation = [
  { page: 'overview', icon: LayoutDashboard, label: 'Visão geral' },
  { page: 'contents', icon: FileText, label: 'Conteúdos' },
  { page: 'sources', icon: Link2, label: 'Origens de tráfego' },
  { page: 'devices', icon: MonitorSmartphone, label: 'Dispositivos' },
  { page: 'location', icon: Globe2, label: 'Localização' },
  { page: 'settings', icon: Settings2, label: 'Configurações' },
] as const

export function DashboardLayout({
  children,
  page,
  onNavigate,
  authenticated,
}: {
  children: React.ReactNode
  page: Page
  onNavigate: (page: Page) => void
  authenticated: boolean
}) {
  const [menu, setMenu] = useState(false)
  const [signOutError, setSignOutError] = useState('')
  const asideRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menu) return
    const menuButton = menuRef.current
    asideRef.current?.querySelector<HTMLButtonElement>('.mobile-close')?.focus()
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false)
      if (event.key !== 'Tab') return
      const controls = Array.from(
        asideRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      ).filter((element) => element.getClientRects().length > 0)
      const first = controls[0]
      const last = controls.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', keyboard)
    return () => {
      document.removeEventListener('keydown', keyboard)
      menuButton?.focus()
    }
  }, [menu])
  function navigate(next: Page) {
    onNavigate(next)
    setMenu(false)
  }
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>
      {menu && (
        <button
          className="sidebar-backdrop"
          aria-label="Fechar navegação"
          onClick={() => setMenu(false)}
        />
      )}
      <aside
        id="primary-navigation"
        ref={asideRef}
        className={`sidebar ${menu ? 'is-open' : ''}`}
        aria-label="Navegação principal"
      >
        <a href="#overview" className="brand" onClick={() => navigate('overview')}>
          <img
            className="brand-logo"
            src="/logo-valente-br-01.png"
            alt="CE-VALENTE"
            width={350}
            height={72}
          />
        </a>
        <button
          className="mobile-close icon-button"
          type="button"
          aria-label="Fechar menu"
          onClick={() => setMenu(false)}
        >
          <X size={19} />
        </button>
        <div className="workspace-label">
          <span className="workspace-icon">
            <BarChart3 size={18} aria-hidden="true" />
          </span>
          <div>
            <strong>Estatísticas do site</strong>
            <span>Visão de desempenho</span>
          </div>
          <ChevronRight size={14} aria-hidden="true" />
        </div>
        <span className="nav-caption">PRINCIPAL</span>
        <nav>
          {navigation.slice(0, -1).map(({ page: key, icon: Icon, label }) => (
            <a
              href={`#${key}`}
              key={key}
              aria-current={page === key ? 'location' : undefined}
              className={`nav-item ${page === key ? 'active' : ''}`}
              onClick={() => navigate(key)}
            >
              <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
              {label}
              {page === key && <span className="nav-active-dot" />}
            </a>
          ))}
          <button
            type="button"
            className="nav-item disabled-nav"
            disabled
            title="Relatórios e exportações estão planejados para uma próxima versão"
          >
            <FileBarChart size={18} aria-hidden="true" />
            <span>Relatórios</span>
            <span className="soon-badge">Em breve</span>
          </button>
          <div className="nav-divider" />
          <a
            href="#settings"
            onClick={() => navigate('settings')}
            aria-current={page === 'settings' ? 'page' : undefined}
            className={`nav-item ${page === 'settings' ? 'active' : ''}`}
          >
            <Settings2 size={18} strokeWidth={1.7} aria-hidden="true" />
            Configurações
          </a>
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-note">
            <ShieldCheck size={20} aria-hidden="true" />
            <h3>Dados reais. Acesso seguro.</h3>
            <p>
              Conexão direta com sua fonte,
              <br />
              com as permissões preservadas.
            </p>
            <span>
              <span className="small-dot" /> Somente leitura
            </span>
          </div>
          <div className="sidebar-version">
            <span>Versão demonstrativa</span>
            <span>v0.1.0</span>
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="mobile-menu icon-button"
              ref={menuRef}
              aria-controls="primary-navigation"
              aria-expanded={menu}
              type="button"
              aria-label="Abrir menu de navegação"
              onClick={() => setMenu(!menu)}
            >
              <Menu size={20} />
            </button>
            <span>Estatísticas</span>
            <ChevronRight size={13} aria-hidden="true" />
            <strong>{authenticated ? pageTitles[page] : 'Acesso ao painel'}</strong>
          </div>
          <div className="topbar-actions">
            <span className="environment-badge">Demonstrativo</span>
            <span className="source-connection">
              <Database size={14} aria-hidden="true" />
              Supabase{' '}
              <span
                className={`connection-dot ${authenticated ? 'signed-in' : ''}`}
                title={
                  authenticated
                    ? 'Sessão autenticada; autorização validada pelas consultas'
                    : configured
                      ? 'Configurado; aguardando autenticação'
                      : 'Não configurado'
                }
              />
            </span>
            <span className="topbar-separator" />
            {authenticated ? (
              <button
                className="icon-button"
                aria-label="Sair do painel"
                type="button"
                onClick={async () => {
                  try {
                    const { error } = await supabase!.auth.signOut({ scope: 'local' })
                    setSignOutError(
                      error ? 'Não foi possível encerrar a sessão. Tente novamente.' : '',
                    )
                  } catch {
                    setSignOutError('Não foi possível encerrar a sessão. Tente novamente.')
                  }
                }}
              >
                <LogOut size={17} />
              </button>
            ) : (
              <button
                type="button"
                className="button primary header-login"
                onClick={() => document.getElementById('login-email')?.focus()}
              >
                <LockKeyhole size={15} aria-hidden="true" />
                Entrar
              </button>
            )}
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>
          {signOutError && (
            <p role="alert" className="form-error">
              {signOutError}
            </p>
          )}
          {children}
        </main>
        <footer className="app-footer">
          <span>
            CE-VALENTE <span className="footer-separator">/</span> Inteligência para acompanhar
            resultados.
          </span>
          <span>
            <ShieldCheck size={12} aria-hidden="true" /> Fonte exclusiva: Supabase
          </span>
        </footer>
      </div>
    </div>
  )
}
