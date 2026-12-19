import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BROCHURE_CATEGORIES } from '../data/brochures.js';
import { toCleanPath } from '../routes.js';

const CMS_URL = (import.meta.env.VITE_CMS_URL || '').replace(/\/$/, '');
const API_KEY = import.meta.env.VITE_CMS_API_KEY || '';

const resolvePdfUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/uploads/')) return `${CMS_URL}${url}`;
  return url;
};

export default function BrochureModal({ open, onClose }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [cmsBrochures, setCmsBrochures] = useState([]);

  useEffect(() => {
    if (!open || !CMS_URL || !API_KEY) return undefined;
    let cancelled = false;
    fetch(`${CMS_URL}/api/public/brochures`, { headers: { 'x-api-key': API_KEY } })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && Array.isArray(json?.data)) {
          setCmsBrochures(json.data);
        }
      })
      .catch(() => {
        /* keep built-in brochures if CMS is unreachable */
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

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

  const mergedCategories = useMemo(() => {
    const groups = BROCHURE_CATEGORIES.map((group) => ({
      category: group.category,
      items: group.items.map((item) => ({ ...item })),
    }));

    const byRoute = new Map();
    const byCategory = new Map();
    for (const group of groups) {
      byCategory.set(group.category, group);
      for (const item of group.items) {
        if (item.to) byRoute.set(item.to, item);
      }
    }

    for (const doc of cmsBrochures) {
      const pdfUrl = resolvePdfUrl(doc.pdfUrl);
      const existing = doc.routePath ? byRoute.get(doc.routePath) : null;
      if (existing) {
        if (doc.title) existing.label = doc.title;
        if (doc.duration) existing.duration = doc.duration;
        if (pdfUrl) {
          existing.pdf = pdfUrl;
          existing.fileName = doc.originalName || '';
        }
      } else {
        const catName = doc.category || 'Char Dham & Do Dham';
        let targetGroup = byCategory.get(catName);
        if (!targetGroup) {
          targetGroup = { category: catName, items: [] };
          byCategory.set(catName, targetGroup);
          groups.push(targetGroup);
        }
        targetGroup.items.push({
          label: doc.title,
          to: doc.routePath || '',
          duration: doc.duration || 'Itinerary',
          pdf: pdfUrl,
          fileName: doc.originalName || '',
        });
      }
    }

    return groups;
  }, [cmsBrochures]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filteredCategories = mergedCategories
    .map((group) => ({
      ...group,
      items: q
        ? group.items.filter(
            (item) =>
              item.label.toLowerCase().includes(q) ||
              item.duration.toLowerCase().includes(q) ||
              group.category.toLowerCase().includes(q)
          )
        : group.items,
    }))
    .filter((group) => group.items.length > 0);

  const handleView = (to) => {
    if (!to) return;
    onClose();
    navigate(toCleanPath(to));
  };

  const handleDownload = (item) => {
    if (item.pdf) {
      const a = document.createElement('a');
      a.href = item.pdf;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.download = item.fileName || item.pdf.split('/').pop() || 'itinerary-brochure.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    if (item.to) {
      onClose();
      navigate(toCleanPath(item.to));
      setTimeout(() => window.print(), 700);
    }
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
            <p>Choose any yatra or tour itinerary to view or download as PDF brochure.</p>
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
                  {group.items.map((item, idx) => (
                    <div className="brochure-card" key={`${item.to || item.label}-${idx}`}>
                      <div className="brochure-card-info">
                        <div className="brochure-card-title">{item.label}</div>
                        <div className="brochure-card-meta">
                          {item.duration}
                          {item.pdf ? ' · PDF Ready' : ''}
                        </div>
                      </div>
                      <div className="brochure-card-actions">
                        {item.to && (
                          <button
                            type="button"
                            className="brochure-btn brochure-btn-view"
                            onClick={() => handleView(item.to)}
                          >
                            View
                          </button>
                        )}
                        <button
                          type="button"
                          className="brochure-btn brochure-btn-download"
                          onClick={() => handleDownload(item)}
                        >
                          {item.pdf ? 'Download PDF' : 'PDF'}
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
