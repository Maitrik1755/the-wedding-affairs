import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(!siteConfig.preloader.enabled);

  useEffect(() => {
    if (!siteConfig.preloader.enabled) return;

    const leaveTimer = window.setTimeout(() => setLeaving(true), 1150);
    const doneTimer = window.setTimeout(() => setDone(true), 1750);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`preloader${leaving ? ' is-leaving' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader-brand">
        {siteConfig.brand.nameFirst} <em>{siteConfig.brand.nameItalic}</em>
      </div>
      <div className="preloader-line" />
      <div className="preloader-tag">{siteConfig.preloader.tagline}</div>
    </div>
  );
}
