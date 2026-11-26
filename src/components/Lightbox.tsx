import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto } from '../config/siteConfig';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const isOpen = currentIndex !== null && photos.length > 0;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || currentIndex === null) return null;

  const activePhoto = photos[currentIndex];
  const hasMultiple = photos.length > 1;

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-[#1c0e14]/94 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen image lightbox"
      onClick={onClose}
    >
      <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#ffd9e5]">
        <span>
          {currentIndex + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white transition hover:border-[#d78da5] hover:bg-[#d78da5]"
        >
          <X size={20} />
        </button>
      </div>

      {hasMultiple && (
        <button
          type="button"
          aria-label="Previous image"
          onClick={(event) => {
            event.stopPropagation();
            onNavigate((currentIndex - 1 + photos.length) % photos.length);
          }}
          className="absolute left-3 sm:left-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white transition hover:border-[#d78da5] hover:bg-[#d78da5]"
        >
          <ChevronLeft size={22} />
        </button>
      )}

      <figure
        className="flex max-h-[85vh] max-w-[90vw] flex-col items-center justify-center gap-3"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={activePhoto.src}
          alt={activePhoto.alt}
          className="max-h-[78vh] max-w-full object-contain shadow-2xl"
        />
        {(activePhoto.caption || activePhoto.alt) && (
          <figcaption className="text-center font-serif text-lg italic text-[#fff8fa]/90">
            {activePhoto.caption || activePhoto.alt}
          </figcaption>
        )}
      </figure>

      {hasMultiple && (
        <button
          type="button"
          aria-label="Next image"
          onClick={(event) => {
            event.stopPropagation();
            onNavigate((currentIndex + 1) % photos.length);
          }}
          className="absolute right-3 sm:right-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white transition hover:border-[#d78da5] hover:bg-[#d78da5]"
        >
          <ChevronRight size={22} />
        </button>
      )}
    </div>
  );
}
