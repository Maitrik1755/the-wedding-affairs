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
  const [weddingPage, setWeddingPage] = useState(1);
  const weddingPageSize = 9;

  const visiblePhotos = portfolio.collections
    .filter((item) => item.category === activeCategory)
    .flatMap((collection) =>
      collection.gallery.map((photo) => ({
        ...photo,
        key: `${collection.id}-${photo.src}`,
      })),
    );
  const pageCount = Math.ceil(visiblePhotos.length / weddingPageSize);
  const pageOffset = (weddingPage - 1) * weddingPageSize;
  const pagePhotos =
    activeCategory === 'wedding'
      ? visiblePhotos.slice(pageOffset, pageOffset + weddingPageSize)
      : visiblePhotos;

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
                onClick={() => {
                  setActiveCategory(tab.id);
                  setWeddingPage(1);
                }}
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
          {pagePhotos.map((photo, index) => (
            <button
              key={photo.key}
              type="button"
              className="portfolio-item"
              onClick={() => {
                const photos = visiblePhotos.map(({ key, ...item }) => item);
                onOpenLightbox(
                  photos,
                  activeCategory === 'wedding' ? pageOffset + index : index,
                );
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

        {activeCategory === 'wedding' && pageCount > 1 && (
          <nav className="portfolio-pagination" aria-label="Wedding gallery pages">
            <button
              type="button"
              className="portfolio-page-button"
              onClick={() => setWeddingPage((page) => page - 1)}
              disabled={weddingPage === 1}
            >
              Previous
            </button>
            <span aria-live="polite">
              Page {weddingPage} of {pageCount}
            </span>
            <button
              type="button"
              className="portfolio-page-button"
              onClick={() => setWeddingPage((page) => page + 1)}
              disabled={weddingPage === pageCount}
            >
              Next
            </button>
          </nav>
        )}

        <div className="portfolio-cta reveal">
          <a href={portfolio.bottomCta.href} className="btn">
            {portfolio.bottomCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
