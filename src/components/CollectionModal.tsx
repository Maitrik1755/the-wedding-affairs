import { useEffect } from 'react';
import { X } from 'lucide-react';
import { GalleryPhoto, PortfolioCollection } from '../config/siteConfig';

interface CollectionModalProps {
  collection: PortfolioCollection | null;
  onClose: () => void;
  onSelectPhoto: (photos: GalleryPhoto[], index: number) => void;
}

export function CollectionModal({
  collection,
  onClose,
  onSelectPhoto,
}: CollectionModalProps) {
  useEffect(() => {
    if (!collection) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [collection, onClose]);

  if (!collection) return null;

  return (
    <div
      className="gallery-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="collection-modal-title"
      onClick={onClose}
    >
      <div
        className="gallery-modal-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="gallery-topbar">
          <div>
            <p className="eyebrow">{collection.categoryLabel}</p>
            <h2 id="collection-modal-title">{collection.title}</h2>
          </div>

          <button
            id="galleryClose"
            type="button"
            className="gallery-close"
            aria-label="Close gallery"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="gallery-body">
          {collection.reviewText && (
            <div className="gallery-review">
              <div className="gallery-review-label">Client Review</div>
              <p className="gallery-review-text">
                {collection.reviewAuthor}: “{collection.reviewText}”
              </p>
            </div>
          )}

          <div className="gallery-grid">
            {collection.gallery.map((photo, index) => (
              <button
                key={`${photo.src}-${index}`}
                type="button"
                className="gallery-photo-btn"
                aria-label={`Open photo ${index + 1} of ${collection.gallery.length} in fullscreen lightbox`}
                onClick={() => onSelectPhoto(collection.gallery, index)}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
