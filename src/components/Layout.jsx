import { Link } from 'react-router-dom'

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__bar">
          <Link to="/" className="app-header__brand">
            <span className="app-header__logo" aria-hidden="true">
              <span className="app-header__logo-star">✦</span>
            </span>
            <span className="app-header__title">¿Quién seré yo?</span>
          </Link>
          <Link to="/" className="button is-rounded app-header__cta is-hidden-mobile">
            UNIMAR
          </Link>
        </div>
      </header>
      <main className="app-main">{children}</main>
    </div>
  )
}
