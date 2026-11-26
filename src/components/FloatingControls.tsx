import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function FloatingControls() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href={siteConfig.floatingActions.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label={siteConfig.floatingActions.whatsappAriaLabel}
      >
        <MessageCircle size={26} fill="currentColor" strokeWidth={1.6} />
      </a>

      <button
        type="button"
        className={`back-top${showBackTop ? ' visible' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
