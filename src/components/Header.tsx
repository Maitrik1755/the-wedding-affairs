import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`header${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
    >
      <div className="nav">
        <a href="#home" className="brand" onClick={closeMenu}>
          {siteConfig.brand.logoUrl ? (
            <img
              src={siteConfig.brand.logoUrl}
              alt={siteConfig.brand.logoAlt}
              className="h-9 w-auto object-contain"
            />
          ) : (
            <>
              {siteConfig.brand.nameFirst}{' '}
              <em>{siteConfig.brand.nameItalic}</em>
            </>
          )}
        </a>

        <button
          id="menuToggle"
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>

        <nav
          id="navLinks"
          className={`nav-links${menuOpen ? ' open' : ''}`}
          aria-label="Primary navigation"
        >
          {siteConfig.navigation.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            href={siteConfig.navigation.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            onClick={closeMenu}
          >
            {siteConfig.navigation.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
