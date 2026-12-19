// @manual — hand-converted (behaviour of the original review slider <script>) + synced with CMS Testimonials
import { useAutoSlider, useSwipe } from '../../hooks/useAutoSlider.js';
import { isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../../cms/useCmsHome.js';

const DEFAULT_REVIEWS = [
  {
    name: 'Rajesh Sharma',
    city: 'Delhi, India',
    avatar: 'https://plus.unsplash.com/premium_photo-1682096592504-5bc960bea6d7?w=500&auto=format&fit=crop&q=60',
    source: 'Google',
    rating: 5,
    timeAgo: '2 weeks ago',
    packageTaken: 'Char Dham Yatra · 8 Days',
    reviewTitle: 'A beautifully organised pilgrimage experience',
    reviewBody:
      'The entire Char Dham journey was managed very smoothly. The team was helpful throughout the trip, the hotels were comfortable and the travel arrangements were well organised.',
    verified: true,
    destinationTag: 'Char Dham',
  },
  {
    name: 'Anita Verma',
    city: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1758599543125-0a927f1d7a3b?w=500&auto=format&fit=crop&q=60',
    source: 'Google',
    rating: 5,
    timeAgo: '1 month ago',
    packageTaken: 'Do Dham Yatra · 5 Days',
    reviewTitle: 'Very helpful team for senior citizens',
    reviewBody:
      'We travelled with our parents and were initially worried about the journey. The team guided us properly and helped us at every stage.',
    verified: true,
    destinationTag: 'Kedarnath · Badrinath',
  },
  {
    name: 'Amit Kapoor',
    city: 'Bengaluru, India',
    avatar: 'https://images.unsplash.com/photo-1599475735868-a8924c458792?w=500&auto=format&fit=crop&q=60',
    source: 'Google',
    rating: 5,
    timeAgo: '2 months ago',
    packageTaken: 'Kedarnath Helicopter · 2 Days',
    reviewTitle: 'Excellent helicopter travel experience',
    reviewBody:
      'Our Kedarnath helicopter trip was handled professionally. The team shared all the required information beforehand and kept us updated about the journey.',
    verified: true,
    destinationTag: 'Kedarnath Dham',
  },
  {
    name: 'Neha Agarwal',
    city: 'Jaipur, India',
    avatar: 'https://plus.unsplash.com/premium_photo-1681494630816-6711406f51f5?w=500&auto=format&fit=crop&q=60',
    source: 'Google',
    rating: 5,
    timeAgo: '3 months ago',
    packageTaken: 'Family Char Dham · 9 Days',
    reviewTitle: 'A memorable family spiritual journey',
    reviewBody:
      'From hotel arrangements to transportation, everything was planned properly. Our family enjoyed the journey and the team remained available whenever we needed assistance.',
    verified: true,
    destinationTag: 'Char Dham Yatra',
  },
];

const GOOGLE_REVIEWS_URL = 'https://share.google/k8h8QwBqwSySMCrAz';

/* Converted from <section class="premium-reviews"> — synced with CMS Testimonials */
export default function PremiumReviews() {
  const cms = useCmsHome();
  const section = cms?.testimonialsSection;

  const reviews =
    Array.isArray(section?.reviews) && section.reviews.length > 0
      ? section.reviews.map((r, idx) => ({
          name: r.name,
          city: r.city || '',
          avatar: isRealCmsMedia(r.avatar)
            ? resolveCmsMedia(r.avatar)
            : DEFAULT_REVIEWS[idx % DEFAULT_REVIEWS.length].avatar,
          source: r.source || 'Google',
          rating: Number(r.rating) || 5,
          timeAgo: r.timeAgo || '',
          packageTaken: r.packageTaken || '',
          reviewTitle: r.reviewTitle || '',
          reviewBody: r.reviewBody || '',
          verified: r.verified !== false,
          destinationTag: r.destinationTag || 'Char Dham',
        }))
      : DEFAULT_REVIEWS;

  const slider = useAutoSlider(reviews.length, 5500);
  const swipe = useSwipe(slider.next, slider.prev);
  const summary = section?.ratingSummary;
  const stars = summary?.stars || { five: 92, four: 6, three: 2, two: 0, one: 0 };

  const breakdown = [
    { star: 5, pct: stars.five ?? 0 },
    { star: 4, pct: stars.four ?? 0 },
    { star: 3, pct: stars.three ?? 0 },
    { star: 2, pct: stars.two ?? 0 },
    { star: 1, pct: stars.one ?? 0 },
  ];

  return (
    <section className="premium-reviews" id="reviews">
      <div className="reviews-wrapper">
        {/* SECTION HEADER */}
        <div className="reviews-header">
          <div className="reviews-header-content">
            <div className="reviews-kicker">
              <span></span> {section?.eyebrow || 'TRAVELLER STORIES'} <span></span>
            </div>
            <h2>
              {section?.heading ? (
                section.heading
              ) : (
                <>
                  Experiences That <em>Speak For Us</em>
                </>
              )}
            </h2>
            <p>
              {section?.subheading ||
                'Every journey carries a story. Read what our travellers experienced during their Char Dham pilgrimage.'}
            </p>
          </div>
          {/* GOOGLE RATING — links directly to Google Reviews */}
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="google-review-card"
            style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
            aria-label="Open Google Reviews"
          >
            <div className="google-icon">G</div>
            <div className="google-review-content">
              <div className="google-title">{summary?.source || 'Google Reviews'}</div>
              <div className="google-rating-row">
                <strong>{summary?.overall ?? '4.9'}</strong>
                <div className="google-stars">★★★★★</div>
              </div>
              <span className="google-caption">
                {summary?.totalReviews ? `${summary.totalReviews}+ reviews` : 'Traveller experiences'} · View on Google ↗
              </span>
            </div>
          </a>
        </div>
        {/* REVIEWS CONTENT */}
        <div className="reviews-layout">
          <aside className="rating-panel">
            <div className="rating-panel-inner">
              <span className="rating-label">Overall Experience</span>
              <div className="rating-number">{summary?.overall ?? '4.9'}</div>
              <div className="rating-stars">★★★★★</div>
              <p className="rating-description">
                Traveller feedback reflects our focus on comfortable, organised and memorable pilgrimage experiences.
              </p>
              <div className="rating-divider"></div>
              <div className="rating-breakdown">
                {breakdown.map((row) => (
                  <div className="rating-line" key={row.star}>
                    <span>{row.star}</span> <span className="small-star">★</span>
                    <div className="rating-bar">
                      <span style={{ width: `${row.pct}%` }}></span>
                    </div>
                    <small>{row.pct}%</small>
                  </div>
                ))}
              </div>
              <div className="rating-trust">
                {(Array.isArray(section?.badgePoints) && section.badgePoints.length > 0
                  ? section.badgePoints
                  : ['Traveller Focused', 'Personal Assistance']
                ).map((point, idx) => (
                  <div className="trust-row" key={idx}>
                    <div className="trust-check">✓</div>
                    <div>
                      <strong>{point}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* REVIEW SLIDER */}
          <div className="review-slider-area">
            <button
              className="premium-review-arrow review-left"
              id="reviewPrev"
              aria-label="Previous review"
              onClick={slider.prev}
            >
              <span>←</span>
            </button>
            <div
              className="premium-review-slider"
              id="reviewSlider"
              onMouseEnter={slider.pause}
              onMouseLeave={slider.resume}
              {...swipe}
            >
              {reviews.map((review, index) => (
                <article
                  key={`${review.name}-${index}`}
                  className={index === slider.current ? 'premium-review active' : 'premium-review'}
                >
                  <div className="review-top">
                    <div className="review-user">
                      <div className="review-avatar-wrap">
                        <img src={review.avatar} alt={review.name} />
                        {review.verified && <span className="avatar-check">✓</span>}
                      </div>
                      <div className="review-user-info">
                        <h3>{review.name}</h3>
                        <span>{review.city}</span>
                      </div>
                    </div>
                    <div className="review-google">
                      <span>G</span> {review.source}
                    </div>
                  </div>
                  <div className="review-info-row">
                    <div className="review-stars">{'★'.repeat(Math.min(5, Math.max(1, review.rating)))}</div>
                    <span className="review-date">{review.timeAgo}</span>
                  </div>
                  {review.packageTaken && (
                    <div className="trip-tags">
                      <span>{review.packageTaken}</span>
                    </div>
                  )}
                  <div className="review-content">
                    <div className="quote-mark">“</div>
                    {review.reviewTitle && <h4>{review.reviewTitle}</h4>}
                    <p>{review.reviewBody}</p>
                  </div>
                  <div className="review-bottom">
                    {review.verified && (
                      <span className="verified-review">
                        <b>✓</b> Verified Traveller
                      </span>
                    )}
                    <span className="review-destination">{review.destinationTag}</span>
                  </div>
                </article>
              ))}
            </div>
            <button
              className="premium-review-arrow review-right"
              id="reviewNext"
              aria-label="Next review"
              onClick={slider.next}
            >
              <span>→</span>
            </button>
            <div className="premium-review-dots">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  className={index === slider.current ? 'premium-dot active' : 'premium-dot'}
                  data-index={index}
                  onClick={() => slider.goTo(index)}
                >
                  {' '}
                </button>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 22px',
                  borderRadius: '999px',
                  background: '#1a73e8',
                  color: '#ffffff',
                  fontSize: '13px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  boxShadow: '0 6px 18px rgba(26, 115, 232, 0.25)',
                }}
              >
                <span>G</span> View All Live Google Reviews ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
