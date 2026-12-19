import { Link } from 'react-router-dom';
import { useCmsHome } from '../../cms/useCmsHome.js';
import { toCleanPath } from '../../routes.js';

const DEFAULT_POINTS = [
  'Experienced Travel Team',
  'Personalized Tour Planning',
  'Dedicated Customer Support',
];

const DEFAULT_STATS = [
  { icon: '👥', value: '500+', label: 'Happy Customers' },
  { icon: '★', value: '10+', label: 'Years Experience' },
  { icon: '✈', value: '20+', label: 'Tours Completed' },
  { icon: '✓', value: '100%', label: 'Professional Team' },
];

const ICON_MAP = {
  users: '👥',
  star: '★',
  plane: '✈',
  check: '✓',
  shield: '🛡',
  heart: '♥',
};

/* Converted from <section class="premium-travel-cta"> — synced with CMS Trust & Stats */
export default function PremiumTravelCta() {
  const cms = useCmsHome();
  const trust = cms?.trustSection;

  const points =
    Array.isArray(trust?.checklistPoints) && trust.checklistPoints.length > 0
      ? trust.checklistPoints
      : DEFAULT_POINTS;

  const stats =
    Array.isArray(trust?.stats) && trust.stats.length > 0
      ? trust.stats.map((s, idx) => ({
          icon: ICON_MAP[s.icon] || s.icon || DEFAULT_STATS[idx % DEFAULT_STATS.length].icon,
          value: s.value,
          label: s.label,
        }))
      : DEFAULT_STATS;

  const ctaLink = toCleanPath(trust?.ctaLink || '/contact-us');
  const isInternal = ctaLink.startsWith('/');

  return (
    <section className="premium-travel-cta">
      <div className="premium-cta-wrapper">
        {/* LEFT CONTENT */}
        <div className="premium-cta-left">
          <div className="premium-trust-badge">
            <span className="premium-badge-dot"></span>{' '}
            {trust?.eyebrow || 'TRUSTED TRAVEL PARTNER'}
          </div>
          <h2>
            {trust?.heading ? (
              trust.heading
            ) : (
              <>
                Travel With <span>Confidence.</span> <br /> Journey With Us.
              </>
            )}
          </h2>
          <p className="premium-cta-description">
            {trust?.paragraph ||
              'From spiritual pilgrimages to unforgettable holidays, our experienced team takes care of every detail to make your journey comfortable, safe and memorable.'}
          </p>
          {/* MINI TRUST POINTS */}
          <div className="premium-trust-points">
            {points.map((pt, idx) => (
              <div className="premium-trust-point" key={idx}>
                <span className="premium-check">✓</span> <span>{pt}</span>
              </div>
            ))}
          </div>
          {/* CTA BUTTONS */}
          <div className="premium-cta-buttons">
            {isInternal ? (
              <Link to={ctaLink} className="premium-main-btn">
                {trust?.ctaLabel || 'Plan Your Journey'} <span>→</span>
              </Link>
            ) : (
              <a href={ctaLink} className="premium-main-btn">
                {trust?.ctaLabel || 'Plan Your Journey'} <span>→</span>
              </a>
            )}
          </div>
        </div>
        {/* RIGHT STATS */}
        <div className="premium-cta-right">
          <div className="premium-stats-heading">
            <span>WHY TRAVEL WITH US?</span>
            <h3>Experience You Can Trust</h3>
          </div>
          <div className="premium-stat-grid">
            {stats.map((stat, idx) => (
              <div className="premium-stat-card" key={idx}>
                <div className="premium-stat-icon">
                  <span>{stat.icon}</span>
                </div>
                <div className="premium-stat-content">
                  <h4>{stat.value}</h4>
                  <p>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
          {/* BOTTOM TRUST STRIP */}
          <div className="premium-support-strip">
            <div className="premium-support-icon">✓</div>
            <div>
              <strong>{trust?.responsibilityText || 'Your Journey, Our Responsibility'}</strong>
              <p>We are here to support you at every step.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
