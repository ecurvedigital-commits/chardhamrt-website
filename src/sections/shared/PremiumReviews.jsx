// @manual — hand-converted + synced with CMS Testimonials + Google-style filter & sort
import { useMemo, useState } from 'react';
import { useAutoSlider, useSwipe } from '../../hooks/useAutoSlider.js';
import { isRealCmsMedia, resolveCmsMedia, useCmsHome } from '../../cms/useCmsHome.js';

const DEFAULT_REVIEWS = [
  {
    name: 'Hitesh Tanna',
    city: 'Google Reviewer',
    avatar: '',
    source: 'Google Reviews',
    rating: 5,
    timeAgo: '2 years ago',
    packageTaken: 'Char Dham Yatra',
    reviewTitle: 'Comfortable and memorable Char Dham journey',
    reviewBody:
      'We appreciate Gautambhai and Rajubhai of RTT for making our spiritual journey of chardham really very exiting, comfortable and memorable. We appreciate their arrangements of all the hotels stay very comfortable, neat and clean.',
    verified: true,
    destinationTag: 'Chardham Yatra',
    order: 0,
  },
];

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?kgmid=/g/11c5blj6bx&hl=en-IN&q=Raghuvanshi+Tours+%26+Travels#lrd=0x390947001236908b:0x5e40fa37ffed5f6e,1,,,,';

const REVIEW_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'chardham yatra', label: 'Chardham Yatra' },
  { id: 'cooperative team', label: 'Cooperative Team' },
  { id: 'tour experience', label: 'Tour Experience' },
  { id: 'polite staff', label: 'Polite Staff' },
  { id: 'humble staff', label: 'Humble Staff' },
  { id: 'efficient itinerary', label: 'Efficient Itinerary' },
];

const SORT_OPTIONS = [
  { id: 'relevant', label: 'Most relevant' },
  { id: 'newest', label: 'Newest' },
  { id: 'highest', label: 'Highest rating' },
  { id: 'lowest', label: 'Lowest rating' },
];

function parseRelativeAge(timeAgo = '') {
  const s = String(timeAgo).toLowerCase();
  const num = parseInt(s, 10) || 1;
  if (s.includes('day')) return num;
  if (s.includes('week')) return num * 7;
  if (s.includes('month')) return num * 30;
  if (s.includes('year')) return num * 365;
  return 9999;
}

function matchesFilter(review, filterId) {
  if (filterId === 'all') return true;
  const hay = `${review.destinationTag} ${review.packageTaken} ${review.reviewTitle} ${review.reviewBody}`.toLowerCase();
  if (filterId === 'chardham yatra') return hay.includes('chardham') || hay.includes('char dham');
  if (filterId === 'cooperative team') return hay.includes('cooperative') || hay.includes('team') || hay.includes('helpful') || hay.includes('appreciate');
  if (filterId === 'tour experience') return hay.includes('experience') || hay.includes('journey') || hay.includes('trip') || hay.includes('tour');
  if (filterId === 'polite staff') return hay.includes('polite') || hay.includes('staff') || hay.includes('respectful');
  if (filterId === 'humble staff') return hay.includes('humble') || hay.includes('kind') || hay.includes('staff');
  if (filterId === 'efficient itinerary') return hay.includes('itinerary') || hay.includes('arrangement') || hay.includes('organised') || hay.includes('organized');
  return hay.includes(filterId);
}

/* Converted from <section class="premium-reviews"> — synced with CMS Testimonials */
export default function PremiumReviews() {
  const cms = useCmsHome();
  const section = cms?.testimonialsSection;
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevant');

  const allReviews = useMemo(() => {
    if (Array.isArray(section?.reviews) && section.reviews.length > 0) {
      return section.reviews.map((r, idx) => ({
        name: r.name,
        city: r.city || '',
        avatar: isRealCmsMedia(r.avatar) ? resolveCmsMedia(r.avatar) : '',
        source: r.source || 'Google Reviews',
        rating: Number(r.rating) || 5,
        timeAgo: r.timeAgo || '',
        packageTaken: r.packageTaken || '',
        reviewTitle: r.reviewTitle || '',
        reviewBody: r.reviewBody || '',
        verified: r.verified !== false,
        destinationTag: r.destinationTag || 'Char Dham',
        order: r.order ?? idx,
      }));
    }
    return DEFAULT_REVIEWS;
  }, [section]);

  const reviews = useMemo(() => {
    const filtered = allReviews.filter((r) => matchesFilter(r, activeFilter));
    const list = [...filtered];
    if (sortBy === 'highest') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'lowest') list.sort((a, b) => a.rating - b.rating);
    else if (sortBy === 'newest') list.sort((a, b) => parseRelativeAge(a.timeAgo) - parseRelativeAge(b.timeAgo));
    else list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    return list;
  }, [allReviews, activeFilter, sortBy]);

  const slider = useAutoSlider(Math.max(1, reviews.length), 5500);
  const swipe = useSwipe(slider.next, slider.prev);
  const summary = section?.ratingSummary;
  const stars = summary?.stars || { five: 80, four: 10, three: 4, two: 2, one: 4 };

  const breakdown = [
    { star: 5, pct: stars.five ?? 0 },
    { star: 4, pct: stars.four ?? 0 },
    { star: 3, pct: stars.three ?? 0 },
    { star: 2, pct: stars.two ?? 0 },
    { star: 1, pct: stars.one ?? 0 },
  ];

  const activeIndex = reviews.length > 0 ? Math.min(slider.current, reviews.length - 1) : 0;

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
                <strong>{summary?.overall ?? '4.6'}</strong>
                <div className="google-stars">★★★★★</div>
              </div>
              <span className="google-caption">
                {summary?.totalReviews ? `${summary.totalReviews} reviews` : '152 reviews'} · View on Google ↗
              </span>
            </div>
          </a>
        </div>

        {/* FILTER CHIPS & SORT */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '22px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {REVIEW_FILTERS.map((f) => {
              const count = allReviews.filter((r) => matchesFilter(r, f.id)).length;
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(f.id);
                    slider.goTo(0);
                  }}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '999px',
                    border: isActive ? '1px solid #1a73e8' : '1px solid #dce3ed',
                    background: isActive ? '#e8f0fe' : '#ffffff',
                    color: isActive ? '#1a73e8' : '#334155',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {f.label} <span style={{ opacity: 0.7, marginLeft: '4px' }}>{count}</span>
                </button>
              );
            })}
          </div>
          <select
            aria-label="Sort reviews"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              slider.goTo(0);
            }}
            style={{
              padding: '7px 12px',
              borderRadius: '999px',
              border: '1px solid #dce3ed',
              background: '#ffffff',
              color: '#334155',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                Sort: {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* REVIEWS CONTENT */}
        <div className="reviews-layout">
          <aside className="rating-panel">
            <div className="rating-panel-inner">
              <span className="rating-label">Overall Experience</span>
              <div className="rating-number">{summary?.overall ?? '4.6'}</div>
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
            {reviews.length > 1 && (
              <button
                className="premium-review-arrow review-left"
                id="reviewPrev"
                aria-label="Previous review"
                onClick={slider.prev}
              >
                <span>←</span>
              </button>
            )}
            <div
              className="premium-review-slider"
              id="reviewSlider"
              onMouseEnter={slider.pause}
              onMouseLeave={slider.resume}
              {...swipe}
            >
              {reviews.length === 0 ? (
                <article className="premium-review active">
                  <div className="review-content" style={{ textAlign: 'center', padding: '40px 20px' }}>
                    <h4>No reviews match this filter yet</h4>
                    <p>View all {summary?.totalReviews || 152} real reviews directly on Google.</p>
                  </div>
                </article>
              ) : (
                reviews.map((review, index) => (
                  <article
                    key={`${review.name}-${index}`}
                    className={index === activeIndex ? 'premium-review active' : 'premium-review'}
                  >
                    <div className="review-top">
                      <div className="review-user">
                        <div className="review-avatar-wrap">
                          {review.avatar ? (
                            <img src={review.avatar} alt={review.name} />
                          ) : (
                            <div
                              style={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '50%',
                                background: '#ea580c',
                                color: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 700,
                                fontSize: '18px',
                              }}
                            >
                              {(review.name || 'G').trim().charAt(0).toUpperCase()}
                            </div>
                          )}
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
                ))
              )}
            </div>
            {reviews.length > 1 && (
              <>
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
                      className={index === activeIndex ? 'premium-dot active' : 'premium-dot'}
                      data-index={index}
                      onClick={() => slider.goTo(index)}
                    >
                      {' '}
                    </button>
                  ))}
                </div>
              </>
            )}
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
