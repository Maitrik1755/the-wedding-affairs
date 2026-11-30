import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

/**
 * Accepts either a bare YouTube ID or a full URL
 * (watch?v=, youtu.be/, /embed/, /shorts/) and returns just the ID.
 */
function extractYoutubeId(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/,
  );
  return match ? match[1] : undefined;
}

export function VideoTestimonials() {
  const { videoTestimonials } = siteConfig;
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeVideoIds, setActiveVideoIds] = useState<Record<string, boolean>>(
    {},
  );

  const updateNavState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateNavState();
    window.addEventListener('resize', updateNavState);
    return () => window.removeEventListener('resize', updateNavState);
  }, [updateNavState]);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('.video-card');
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.6;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      className="section section-blush video-testimonials"
      id="testimonials"
    >
      <div className="wrap">
        <div className="video-head reveal">
          <div>
            <p className="eyebrow">{videoTestimonials.eyebrow}</p>
            <h2 className="heading-display">
              {videoTestimonials.titleRegular}{' '}
              <em>{videoTestimonials.titleItalic}</em>
            </h2>
            <p className="video-head-sub">{videoTestimonials.subtitle}</p>
          </div>

          <div className="video-nav">
            <button
              id="videoPrev"
              type="button"
              className="video-nav-btn"
              aria-label="Previous couple testimonial"
              disabled={!canPrev}
              onClick={() => scrollTrack(-1)}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              id="videoNext"
              type="button"
              className="video-nav-btn"
              aria-label="Next couple testimonial"
              disabled={!canNext}
              onClick={() => scrollTrack(1)}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div
          id="videoTrack"
          ref={trackRef}
          className="video-grid"
          onScroll={updateNavState}
        >
          {videoTestimonials.items.map((item) => {
            const isPlaying = Boolean(activeVideoIds[item.id]);
            const youtubeId = extractYoutubeId(item.youtubeId);
            const canPlay = Boolean(youtubeId || item.videoSrc);

            return (
              <article key={item.id} className="video-card">
                <div className="video-frame">
                  {youtubeId && isPlaying ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1`}
                      title={`${item.heading} wedding film`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ) : item.videoSrc && isPlaying ? (
                    <video
                      src={item.videoSrc}
                      poster={item.thumbnailImage}
                      controls
                      autoPlay
                      muted
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <button
                      type="button"
                      className="video-thumb-btn"
                      aria-label={
                        canPlay
                          ? `Play ${item.heading}`
                          : `${item.heading} video preview`
                      }
                      onClick={() => {
                        if (canPlay) {
                          setActiveVideoIds((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }));
                        }
                      }}
                    >
                      <img
                        src={item.thumbnailImage}
                        alt={item.thumbnailAlt}
                        loading="lazy"
                      />
                      <span className="video-play-pill" aria-hidden="true">
                        <Play size={22} fill="currentColor" />
                      </span>
                    </button>
                  )}
                </div>

                <div className="video-card-body">
                  <h3 className="video-heading">{item.heading}</h3>
                  <p className="video-caption">{item.caption}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}