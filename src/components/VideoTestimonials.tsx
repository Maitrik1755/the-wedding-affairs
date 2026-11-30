import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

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

            return (
              <article key={item.id} className="video-card reveal">
                <div className="video-frame">
                  {item.youtubeId ? (
                    isPlaying ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
                        title={`${item.heading} wedding film`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        className="video-thumb-btn"
                        aria-label={`Play ${item.heading}`}
                        onClick={() =>
                          setActiveVideoIds((prev) => ({ ...prev, [item.id]: true }))
                        }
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
                    )
                  ) : item.videoSrc ? (
                    <>
                      <video
                        key={item.videoSrc}
                        src={item.videoSrc}
                        poster={item.thumbnailImage}
                        controls
                        playsInline
                        preload="auto"
                        onPlay={() =>
                          setActiveVideoIds((prev) => ({ ...prev, [item.id]: true }))
                        }
                        onPause={() =>
                          setActiveVideoIds((prev) => ({ ...prev, [item.id]: false }))
                        }
                      />
                      {!isPlaying && (
                        <button
                          type="button"
                          className="video-mobile-play"
                          aria-label={`Play ${item.heading}`}
                          onClick={(event) => {
                            const video = event.currentTarget.parentElement?.querySelector<HTMLVideoElement>('video');
                            if (video) {
                              void video.play();
                              setActiveVideoIds((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                        >
                          <Play size={30} fill="currentColor" />
                        </button>
                      )}
                    </>
                  ) : (
                    <button
                      type="button"
                      className="video-thumb-btn"
                      aria-label={`${item.heading} video preview`}
                    >
                      <img
                        src={item.thumbnailImage}
                        alt={item.thumbnailAlt}
                        loading="lazy"
                      />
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
