import { useEffect, useMemo, useState } from 'react';
import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import baseCss from '../styles/shared/base.css?raw';
import galleryCss from '../styles/gallery/gallery.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

const CMS_URL = (import.meta.env.VITE_CMS_URL || '').replace(/\/$/, '');
const API_KEY = import.meta.env.VITE_CMS_API_KEY || '';

const resolveMediaUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/uploads/')) return `${CMS_URL}${url}`;
  return url;
};

/* Page: /gallery */
export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mediaFilter, setMediaFilter] = useState('all'); // 'all' | 'image' | 'video'
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (!CMS_URL || !API_KEY) {
      setLoading(false);
      setError('Gallery is not connected right now.');
      return undefined;
    }

    let cancelled = false;
    setLoading(true);
    fetch(`${CMS_URL}/api/public/gallery`, {
      headers: { 'x-api-key': API_KEY },
      cache: 'no-store',
    })
      .then((res) => {
        if (!res.ok) throw new Error('Could not load gallery');
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          setItems(Array.isArray(json?.data) ? json.data : []);
          setError('');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Unable to load gallery right now. Please try again shortly.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const photoCount = useMemo(
    () => items.filter((item) => item.mediaType === 'image').length,
    [items]
  );
  const videoCount = useMemo(
    () => items.filter((item) => item.mediaType === 'video').length,
    [items]
  );

  const categories = useMemo(() => {
    const unique = new Set();
    for (const item of items) {
      if (item.category && item.category.trim()) {
        unique.add(item.category.trim());
      }
    }
    return unique.size > 0 ? ['All', ...Array.from(unique)] : [];
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (mediaFilter !== 'all' && item.mediaType !== mediaFilter) return false;
      if (categoryFilter !== 'All' && (item.category || '').trim() !== categoryFilter) {
        return false;
      }
      return true;
    });
  }, [items, mediaFilter, categoryFilter]);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null || filteredItems.length === 0 ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null || filteredItems.length === 0
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, filteredItems.length]);

  const activeItem =
    activeIndex !== null && filteredItems[activeIndex] ? filteredItems[activeIndex] : null;

  const goPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const goNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % filteredItems.length);
  };

  return (
    <>
      <title>Photo &amp; Video Gallery — Raghuvanshi Travels</title>
      <Style css={baseCss} />
      <Header />

      <main className="gallery-page">
        <div className="gallery-container">
          <div className="gallery-hero">
            <span className="gallery-eyebrow">Yatra Moments</span>
            <h1>Photo &amp; Video Gallery</h1>
            <p>
              Explore sacred moments, scenic Himalayan views, and memorable journeys with our
              pilgrims across Char Dham and beyond.
            </p>
          </div>

          {items.length > 0 && (
            <div className="gallery-filters">
              <div className="gallery-tabs" role="tablist" aria-label="Filter gallery by type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaFilter === 'all'}
                  className={`gallery-tab ${mediaFilter === 'all' ? 'active' : ''}`}
                  onClick={() => {
                    setMediaFilter('all');
                    setActiveIndex(null);
                  }}
                >
                  All ({items.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaFilter === 'image'}
                  className={`gallery-tab ${mediaFilter === 'image' ? 'active' : ''}`}
                  onClick={() => {
                    setMediaFilter('image');
                    setActiveIndex(null);
                  }}
                >
                  Photos ({photoCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaFilter === 'video'}
                  className={`gallery-tab ${mediaFilter === 'video' ? 'active' : ''}`}
                  onClick={() => {
                    setMediaFilter('video');
                    setActiveIndex(null);
                  }}
                >
                  Videos ({videoCount})
                </button>
              </div>

              {categories.length > 0 && (
                <div className="gallery-categories" aria-label="Filter gallery by destination">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`gallery-cat-pill ${categoryFilter === cat ? 'active' : ''}`}
                      onClick={() => {
                        setCategoryFilter(cat);
                        setActiveIndex(null);
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {loading ? (
            <div className="gallery-state">
              <h3>Loading gallery...</h3>
              <p>Fetching latest photos and videos.</p>
            </div>
          ) : error ? (
            <div className="gallery-state">
              <h3>Gallery Unavailable</h3>
              <p>{error}</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="gallery-state">
              <h3>No photos or videos yet</h3>
              <p>
                {items.length > 0
                  ? 'Try selecting a different filter above.'
                  : 'New yatra photos and videos will be added here soon.'}
              </p>
            </div>
          ) : (
            <div className="gallery-grid">
              {filteredItems.map((item, idx) => {
                const mediaSrc = resolveMediaUrl(item.mediaUrl);
                const posterSrc = resolveMediaUrl(item.posterUrl);
                return (
                  <button
                    key={item._id || idx}
                    type="button"
                    className="gallery-card"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={
                      item.caption ||
                      (item.mediaType === 'video' ? 'Play gallery video' : 'View gallery photo')
                    }
                  >
                    <div className="gallery-media-wrap">
                      {item.mediaType === 'video' ? (
                        <>
                          {posterSrc ? (
                            <img src={posterSrc} alt={item.caption || 'Gallery video'} loading="lazy" />
                          ) : (
                            <video src={mediaSrc} muted preload="metadata" playsInline />
                          )}
                          <div className="gallery-play-badge" aria-hidden="true">
                            <span className="gallery-play-circle">
                              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </span>
                          </div>
                        </>
                      ) : (
                        <img
                          src={mediaSrc}
                          alt={item.caption || 'Gallery photo'}
                          loading="lazy"
                        />
                      )}
                      {item.category && <span className="gallery-cat-tag">{item.category}</span>}
                    </div>
                    {item.caption && <div className="gallery-card-caption">{item.caption}</div>}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {activeItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery viewer"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="gallery-lb-close"
            aria-label="Close gallery viewer"
            onClick={() => setActiveIndex(null)}
          >
            &times;
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                className="gallery-lb-nav gallery-lb-prev"
                aria-label="Previous item"
                onClick={goPrev}
              >
                &#8249;
              </button>
              <button
                type="button"
                className="gallery-lb-nav gallery-lb-next"
                aria-label="Next item"
                onClick={goNext}
              >
                &#8250;
              </button>
            </>
          )}

          <div className="gallery-lb-content" onClick={(e) => e.stopPropagation()}>
            {activeItem.mediaType === 'video' ? (
              <video
                key={activeItem._id || activeIndex}
                src={resolveMediaUrl(activeItem.mediaUrl)}
                poster={resolveMediaUrl(activeItem.posterUrl) || undefined}
                className="gallery-lb-media"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img
                src={resolveMediaUrl(activeItem.mediaUrl)}
                alt={activeItem.caption || 'Gallery photo'}
                className="gallery-lb-media"
              />
            )}

            <div className="gallery-lb-meta">
              {activeItem.caption && <p className="gallery-lb-caption">{activeItem.caption}</p>}
              <div className="gallery-lb-sub">
                {activeItem.category && <span>{activeItem.category}</span>}
                <span>
                  {activeIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <Style css={galleryCss} />
      <Footer mantra="chardham" />
      <Style css={cdFooterCss} />
    </>
  );
}
