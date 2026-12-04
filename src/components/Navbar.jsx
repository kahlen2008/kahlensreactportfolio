import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const pages = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/awards', label: 'Awards' },
  { to: '/life', label: 'Life' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  // Darker navbar once the user scrolls down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header>
      <nav className={`nav-bar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
        <Link to="/" className="logo" onClick={closeMenu}>
          Kahlen<span>.</span>
        </Link>

        <button
          type="button"
          className={`nav-toggle ${menuOpen ? 'active' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul id="nav-links" className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {pages.map((page) => (
            <li key={page.to}>
              {/* NavLink adds the "active" class to the link for the current page.
                  "end" stops Home from staying active on every other page. */}
              <NavLink to={page.to} end={page.end} onClick={closeMenu}>
                {page.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
