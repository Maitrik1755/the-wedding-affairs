import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="hero" id="home">
      <img
        src={hero.image}
        alt={hero.imageAlt}
        className="hero-image"
        fetchPriority="high"
      />

      <div className="wrap">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="heading-display">
            {hero.titleRegular}
            <br />
            <em>{hero.titleItalic}</em>
          </h1>
          <p className="hero-lead">{hero.description}</p>
          <div className="hero-actions">
            <a href={hero.primaryCta.href} className="btn">
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </motion.div>
      </div>

      <a
        href={hero.scrollTarget}
        className="scroll-cue"
        aria-label="Scroll to about section"
      />
    </section>
  );
}
