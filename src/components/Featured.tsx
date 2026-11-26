import { GalleryPhoto, siteConfig } from '../config/siteConfig';

interface FeaturedProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export function Featured({ onOpenLightbox }: FeaturedProps) {
  const { featured } = siteConfig;

  const lightboxPhotos: GalleryPhoto[] = featured.items.map((item) => ({
    src: item.image,
    alt: item.alt,
    caption: item.caption,
  }));

  return (
    <section className="section section-blush featured">
      <div className="wrap">
        <div className="featured-intro reveal">
          <div>
            <p className="eyebrow">{featured.eyebrow}</p>
            <h2 className="heading-display">
              {featured.titleRegular} <em>{featured.titleItalic}</em>
            </h2>
          </div>
          <p className="featured-note">{featured.note}</p>
        </div>

        <div className="featured-track">
          {featured.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="featured-card reveal"
              onClick={() => onOpenLightbox(lightboxPhotos, idx)}
              aria-label={`View featured frame: ${item.caption}`}
            >
              <img src={item.image} alt={item.alt} loading="lazy" />
              <span className="featured-card-caption">{item.caption}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
