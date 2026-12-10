import { useEffect, useState } from 'react'
import { DashboardLayout, type Page } from './layouts/DashboardLayout'
import { Dashboard } from './pages/Dashboard'
import { useAuth } from './hooks/useAuth'
import { Login } from './pages/Login'

function currentPage(): Page {
  const hash = window.location.hash.slice(1)
  return ['overview', 'contents', 'sources', 'devices', 'location', 'settings'].includes(hash)
    ? (hash as Page)
    : 'overview'
}

export default function App() {
  const session = useAuth()
  const [page, setPage] = useState<Page>(currentPage)
  useEffect(() => {
    const navigate = () => setPage(currentPage())
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  return (
    <DashboardLayout page={page} onNavigate={setPage} authenticated={!!session}>
      {session ? <Dashboard session={session} page={page} /> : <Login />}
    </DashboardLayout>
  )
}
