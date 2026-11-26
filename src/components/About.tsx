import { siteConfig } from '../config/siteConfig';

export function About() {
  const { about } = siteConfig;

  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <div className="about-photo reveal">
          <img src={about.image} alt={about.imageAlt} loading="lazy" />
        </div>

        <div className="about-copy reveal">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 className="heading-display">
            {about.titleRegular} <em>{about.titleItalic}</em>
          </h2>

          {about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <div className="about-stats">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <a
            href={about.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {about.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
