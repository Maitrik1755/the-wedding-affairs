import { siteConfig } from '../config/siteConfig';

export function Services() {
  const { services } = siteConfig;

  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">{services.eyebrow}</p>
          <h2 className="heading-display">
            {services.titleRegular} <em>{services.titleItalic}</em>
          </h2>
        </div>

        <div className="service-grid">
          {services.items.map((service) => (
            <article key={service.id} className="service-card reveal">
              <div className="service-card-media">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                />
              </div>
              <div className="service-card-body">
                <h3 className="heading-display">{service.title}</h3>
                <p>{service.description}</p>
                <div>
                  <a
                    href={service.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    {service.ctaLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
