import { useState } from 'react';
import {
  GalleryPhoto,
  PortfolioCategory,
  siteConfig,
} from '../config/siteConfig';

interface PortfolioProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export function Portfolio({ onOpenLightbox }: PortfolioProps) {
  const { portfolio } = siteConfig;
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>('wedding');

  const visiblePhotos = portfolio.collections
    .filter((item) => item.category === activeCategory)
    .flatMap((collection) =>
      collection.gallery.map((photo) => ({
        ...photo,
        key: `${collection.id}-${photo.src}`,
      })),
    );

  return (
    <section className="section section-dark" id="portfolio">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">{portfolio.eyebrow}</p>
          <h2 className="heading-display">
            {portfolio.titleRegular} <em>{portfolio.titleItalic}</em>
          </h2>
          <p className="section-head-sub">{portfolio.subtitle}</p>
        </div>

        <div
          className="portfolio-tabs reveal"
          role="tablist"
          aria-label="Portfolio categories"
        >
          {portfolio.tabs.map((tab) => {
            const isActive = tab.id === activeCategory;
            return (
              <button
                key={tab.id}
                id={`${tab.id.replace('-', '')}Tab`}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`portfolio-tab${isActive ? ' active' : ''}`}
                onClick={() => setActiveCategory(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id={`${activeCategory.replace('-', '')}Panel`}
          role="tabpanel"
          className="portfolio-grid"
        >
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.key}
              type="button"
              className="portfolio-item"
              onClick={() => {
                const photos = visiblePhotos.map(({ key, ...item }) => item);
                onOpenLightbox(photos, index);
              }}
              aria-label={`Open ${photo.alt} in fullscreen`}
            >
              <div className="portfolio-item-media">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="portfolio-photo"
                />
              </div>
            </button>
          ))}
        </div>

        <div className="portfolio-cta reveal">
          <a href={portfolio.bottomCta.href} className="btn">
            {portfolio.bottomCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
