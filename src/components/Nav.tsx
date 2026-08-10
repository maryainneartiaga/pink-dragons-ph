import { useEffect, useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/members', label: 'Members', end: false },
  { to: '/stories', label: 'Stories', end: false },
  { to: '/merch', label: 'Merch', end: false },
  { to: '/news', label: 'News', end: false },
]

export function Nav() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header
      className={[
        'nav',
        isHome ? 'nav-home' : 'nav-solid',
        menuOpen ? 'nav-menu-open' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <NavLink to="/" className="nav-brand" end>
        <img
          className="nav-logo"
          src={isHome ? '/images/logo-mark.png' : '/images/logo.png'}
          alt=""
          width={40}
          height={40}
        />
        <span className="nav-brand-text">
          <span className="nav-brand-name">Pink Dragons</span>
          <span className="nav-brand-place">Philippines</span>
        </span>
      </NavLink>

      <button
        className="nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls={menuId}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nav-toggle-bar" aria-hidden="true" />
        <span className="nav-toggle-bar" aria-hidden="true" />
        <span className="nav-toggle-bar" aria-hidden="true" />
      </button>

      <nav
        id={menuId}
        className="nav-links"
        aria-label="Primary"
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? 'nav-link is-active' : 'nav-link'
            }
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
