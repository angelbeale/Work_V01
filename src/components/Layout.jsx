import { Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { site } from '../site.js'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])

  return (
    <div className="shell">
      <header className="masthead">
        <Link to="/" className="wordmark">{site.name}</Link>
        <nav>
          <Link to="/">Work</Link>
          <a href={`mailto:${site.email}`}>Contact</a>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="colophon">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </div>
  )
}
