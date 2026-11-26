import { siteConfig } from '../config/siteConfig';

export function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section className="section section-dark" id="contact">
      <div className="wrap">
        <div className="cta-inner reveal">
          <div className="cta-copy">
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 className="heading-display">
              {contact.titleRegular} <em>{contact.titleItalic}</em>
            </h2>
            <p className="cta-sub">{contact.subtitle}</p>
          </div>

          <a
            href={contact.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            {contact.cta.label}
          </a>
        </div>

        <div className="contact-details reveal">
          <div>
            <span className="contact-label">Call / WhatsApp</span>
            <a href={contact.details.phoneHref} className="contact-value">
              {contact.details.phone}
            </a>
          </div>

          <div>
            <span className="contact-label">Email</span>
            <a href={contact.details.emailHref} className="contact-value">
              {contact.details.email}
            </a>
          </div>

          <div>
            <span className="contact-label">Instagram</span>
            <a
              href={contact.details.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-value"
            >
              {contact.details.instagramHandle}
            </a>
          </div>

          <div>
            <span className="contact-label">Office</span>
            <div className="contact-value">
              {contact.details.officeLines.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
