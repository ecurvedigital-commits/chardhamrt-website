import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BROCHURE_CATEGORIES } from '../data/brochures.js';

export default function BrochureModal({ open, onClose }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filteredCategories = BROCHURE_CATEGORIES.map((group) => ({
    ...group,
    items: q
      ? group.items.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.duration.toLowerCase().includes(q) ||
            group.category.toLowerCase().includes(q)
        )
      : group.items,
  })).filter((group) => group.items.length > 0);

  const handleView = (to) => {
    onClose();
    navigate(to);
  };

  const handleDownload = (item) => {
    if (item.pdf) {
      const a = document.createElement('a');
      a.href = item.pdf;
      a.download = item.pdf.split('/').pop() || 'brochure.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    onClose();
    navigate(item.to);
    setTimeout(() => window.print(), 700);
  };

  return (
    <div
      className="brochure-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochureModalTitle"
      onClick={onClose}
    >
      <div className="brochure-modal" onClick={(e) => e.stopPropagation()}>
        <div className="brochure-header">
          <div>
            <h2 id="brochureModalTitle">Download Trip Brochures</h2>
            <p>Choose any yatra or tour itinerary to view or save as PDF brochure.</p>
          </div>
          <button
            type="button"
            className="brochure-close"
            aria-label="Close brochure menu"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="brochure-search-wrap">
          <input
            type="text"
            className="brochure-search"
            placeholder="Search itinerary (e.g. Char Dham, Kedarnath, Helicopter, Nepal)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        <div className="brochure-body">
          {filteredCategories.length === 0 ? (
            <div className="brochure-empty">No trip itinerary found for &ldquo;{query}&rdquo;.</div>
          ) : (
            filteredCategories.map((group) => (
              <div className="brochure-group" key={group.category}>
                <h3 className="brochure-group-title">{group.category}</h3>
                <div className="brochure-grid">
                  {group.items.map((item) => (
                    <div className="brochure-card" key={item.to}>
                      <div className="brochure-card-info">
                        <div className="brochure-card-title">{item.label}</div>
                        <div className="brochure-card-meta">{item.duration}</div>
                      </div>
                      <div className="brochure-card-actions">
                        <button
                          type="button"
                          className="brochure-btn brochure-btn-view"
                          onClick={() => handleView(item.to)}
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="brochure-btn brochure-btn-download"
                          onClick={() => handleDownload(item)}
                        >
                          PDF
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
