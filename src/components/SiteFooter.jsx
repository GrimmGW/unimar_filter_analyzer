import { Link } from 'react-router-dom'
import { footerConfig } from '../data/footerConfig'
import '../styles/footer.css'

function FooterLink({ href, children, external = false }) {
  const className = 'site-footer__link'
  const content = (
    <>
      <span>{children}</span>
      <span className="site-footer__link-icon" aria-hidden="true" />
    </>
  )

  if (external || href.startsWith('http')) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    )
  }

  if (href.startsWith('#')) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    )
  }

  return (
    <Link to={href} className={className}>
      {content}
    </Link>
  )
}

export default function SiteFooter() {
  const { contact, links, aboutLinks, creditLines, copyright } = footerConfig

  return (
    <footer className="site-footer">
      <div className="site-footer__card">
        <div className="site-footer__pattern" aria-hidden="true">
          <i className="fa-regular fa-star site-footer__pattern-star site-footer__pattern-star--1" />
          <i className="fa-regular fa-star site-footer__pattern-star site-footer__pattern-star--2" />
          <i className="fa-regular fa-star site-footer__pattern-star site-footer__pattern-star--3" />
        </div>

        <img
          src="/icon_unimarAnalizer.png"
          alt=""
          className="site-footer__emblem"
          aria-hidden="true"
        />

        <div className="site-footer__inner">
          <div className="site-footer__grid">
            <div
              id="contacto"
              className="site-footer__col site-footer__col--contact"
            >
              <div className="site-footer__contact-row">
                <div className="site-footer__contact-block">
                  <h2 className="site-footer__heading">Contacto</h2>
                  <address className="site-footer__address">
                    <span className="site-footer__address-name">{contact.name}</span>
                    <span>{contact.role}</span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="site-footer__email"
                    >
                      {contact.email}
                    </a>
                  </address>
                </div>

                <nav
                  className="site-footer__social-col"
                  aria-label="Redes sociales"
                >
                  <FooterLink href={links.instagram} external>
                    Instagram
                  </FooterLink>
                  <FooterLink href={links.linkedin} external>
                    LinkedIn
                  </FooterLink>
                </nav>
              </div>
            </div>

            <div className="site-footer__col site-footer__col--center">
              <h2 className="site-footer__brand">
                <span className="site-footer__brand-accent">¿Quién </span>
                seré yo?
              </h2>
              <a
                href={links.unimar}
                className="site-footer__unimar-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Ir a la página de UNIMAR</span>
                <span className="site-footer__unimar-btn-icon" aria-hidden="true">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </a>
            </div>

            <div className="site-footer__col site-footer__col--about">
              <div className="site-footer__about-row">
                <div className="site-footer__about-nav">
                  <h2 className="site-footer__heading">Acerca de</h2>
                  <nav className="site-footer__about-links" aria-label="Navegación">
                    {aboutLinks.map((item) => (
                      <FooterLink key={item.label} href={item.href}>
                        {item.label}
                      </FooterLink>
                    ))}
                  </nav>
                </div>
                <div className="site-footer__credit-col">
                  {creditLines.map((line) => (
                    <span key={line} className="site-footer__credit-line">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="site-footer__copyright">{copyright}</p>
        </div>
      </div>
    </footer>
  )
}
