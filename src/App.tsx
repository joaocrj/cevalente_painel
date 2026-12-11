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
  const userId = session?.user.id
  const [page, setPage] = useState<Page>(currentPage)
  function scrollToSection(next: Page) {
    const target = document.getElementById(next === 'settings' ? 'main-content' : next)
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
      block: 'start',
    })
  }
  function navigate(next: Page) {
    setPage(next)
    if (next === page) requestAnimationFrame(() => scrollToSection(next))
  }
  useEffect(() => {
    if (!userId) return
    const frame = requestAnimationFrame(() => scrollToSection(page))
    return () => cancelAnimationFrame(frame)
  }, [page, userId])
  useEffect(() => {
    const navigate = () => setPage(currentPage())
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  return (
    <DashboardLayout page={page} onNavigate={navigate} authenticated={!!session}>
      {session ? <Dashboard session={session} page={page} /> : <Login />}
    </DashboardLayout>
  )
}
