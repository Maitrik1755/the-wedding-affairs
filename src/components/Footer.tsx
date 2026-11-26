import { siteConfig } from '../config/siteConfig';

export function Footer() {
  const { brand, navigation, contact, footer } = siteConfig;

  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          {brand.nameFirst} <em>{brand.nameItalic}</em>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {navigation.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          {contact.socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
            </a>
          ))}
        </nav>

        <p className="footer-meta">{footer.addressSummary}</p>
        <p className="footer-meta">{footer.copyright}</p>
        <p className="footer-credit">
          <a href={footer.creditUrl}>{footer.creditLabel}</a>
        </p>
      </div>
    </footer>
  );
}
