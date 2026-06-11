import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import unimarLogo from '../assets/UnimarB_logo.png'
import '../styles/navbar.css'

const NAV_ITEMS = [
  { label: 'Analizar', to: '/', isRoute: true },
  { label: 'Sobre la página', to: '#sobre', isRoute: false },
  { label: 'Contacto', to: '#contacto', isRoute: false },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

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
                {item.isRoute ? (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `navbar__pill ${isActive ? 'navbar__pill--active' : ''}`
                    }
                    onClick={closeMenu}
                    end
                  >
                    {item.label}
                  </NavLink>
                ) : (
                  <a
                    href={item.to}
                    className="navbar__pill"
                    onClick={closeMenu}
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
