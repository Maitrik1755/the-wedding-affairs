import { siteConfig } from '../config/siteConfig';

export function WhyChooseUs() {
  const { whyChooseUs } = siteConfig;

  return (
    <section className="section" aria-labelledby="care-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">{whyChooseUs.eyebrow}</p>
          <h2 id="care-title" className="heading-display">
            {whyChooseUs.titleRegular} <em>{whyChooseUs.titleItalic}</em>
          </h2>
        </div>

        <div className="reasons">
          {whyChooseUs.reasons.map((reason) => (
            <div key={reason.number} className="reason reveal">
              <span className="reason-num">{reason.number}</span>
              <h3 className="heading-display">{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
