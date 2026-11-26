import { Instagram } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function InstagramSection() {
  const { instagram } = siteConfig;

  return (
    <section className="section" aria-labelledby="instagram-title">
      <div className="wrap">
        <div className="instagram-head reveal">
          <div>
            <p className="eyebrow">{instagram.eyebrow}</p>
            <h2 id="instagram-title" className="heading-display">
              {instagram.handle}
            </h2>
          </div>

          <a
            href={instagram.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {instagram.ctaLabel}
          </a>
        </div>

        <div className="instagram-grid">
          {instagram.posts.map((post) => (
            <a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-feature reveal"
              aria-label={post.alt}
            >
              <img src={post.image} alt={post.alt} loading="lazy" />
              <span className="instagram-badge" aria-hidden="true">
                <Instagram size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
