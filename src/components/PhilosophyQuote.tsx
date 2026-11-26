import { siteConfig } from '../config/siteConfig';

export function PhilosophyQuote() {
  const { philosophy } = siteConfig;

  return (
    <section className="section section-dark testimonials">
      <div className="wrap testimonials-inner reveal">
        <p className="eyebrow">{philosophy.eyebrow}</p>
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote className="philosophy-quote">{philosophy.quote}</blockquote>
        <cite className="philosophy-cite">{philosophy.author}</cite>
      </div>
    </section>
  );
}
