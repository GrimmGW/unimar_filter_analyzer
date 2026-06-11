import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import unimarLogo from '../assets/UnimarB_logo.png'
import '../styles/navbar.css'

const NAV_ITEMS = [
  { label: 'Analizar', scrollTop: true },
  { label: 'Sobre la página', hash: '#sobre-la-pagina' },
  { label: 'Contacto', hash: '#contacto' },
]

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function scrollToHash(hash) {
  const target = document.querySelector(hash)
  if (!target) return false
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return true
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const closeMenu = () => setMenuOpen(false)

  const handleAnchorClick = (event, hash) => {
    event.preventDefault()
    closeMenu()

    if (location.pathname === '/') {
      scrollToHash(hash)
      window.history.replaceState(null, '', hash)
      return
    }

    navigate(`/${hash}`)
  }

  const handleAnalizarClick = (event) => {
    event.preventDefault()
    closeMenu()

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollToTop: true } })
      return
    }

    if (location.hash) {
      window.history.replaceState(null, '', '/')
    }

    scrollToTop()
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand" onClick={closeMenu}>
          <img
            src={unimarLogo}
            alt="Universidad de Margarita"
            className="navbar__logo"
          />
        </NavLink>

        <nav
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Principal"
        >
          <ul className="navbar__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.scrollTop ? (
                  <a
                    href="/"
                    className={`navbar__pill${
                      location.pathname === '/' ? ' navbar__pill--active' : ''
                    }`}
                    onClick={handleAnalizarClick}
                  >
                    {item.label}
                  </a>
                ) : (
                  <a
                    href={item.hash}
                    className="navbar__pill"
                    onClick={(event) => handleAnchorClick(event, item.hash)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a
            href="https://unimar.edu.ve"
            className="navbar__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ir a UNIMAR
          </a>

          <button
            type="button"
            className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
