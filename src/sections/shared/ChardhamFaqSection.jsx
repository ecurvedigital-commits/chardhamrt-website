// @manual — hand-converted (behaviour of the original FAQ accordion + filter <script>) + synced with CMS FAQs
import { useMemo, useState } from 'react';
import { HOME_FAQS } from '../../data/homeFaqs.js';
import { useCmsHome } from '../../cms/useCmsHome.js';

const DEFAULT_FILTERS = [
  { category: 'all', label: 'All Questions' },
  { category: 'general', label: 'General' },
  { category: 'travel', label: 'Travel' },
  { category: 'helicopter', label: 'Helicopter' },
  { category: 'stay', label: 'Stay & Food' },
  { category: 'registration', label: 'Registration' },
];

const normalize = (s) => (s || '').toLowerCase().trim();

/* FAQ with category filter and a one-open-at-a-time accordion (first item open). */
export default function ChardhamFaqSection() {
  const cms = useCmsHome();
  const section = cms?.faqSection;

  const [openIndex, setOpenIndex] = useState(0);
  const [category, setCategory] = useState('all');

  const faqs = useMemo(() => {
    if (Array.isArray(section?.items) && section.items.length > 0) {
      return section.items.map((item) => ({
        question: item.question,
        category: normalize(item.category),
        answer: Array.isArray(item.answerParagraphs) ? item.answerParagraphs : [String(item.answerParagraphs || '')],
      }));
    }
    return HOME_FAQS.map((item) => ({ ...item, category: normalize(item.category) }));
  }, [section]);

  const filters = useMemo(() => {
    if (Array.isArray(section?.categories) && section.categories.length > 0) {
      const seen = new Set();
      const list = [{ category: 'all', label: 'All Questions' }];
      for (const cat of section.categories) {
        const key = normalize(cat);
        if (!key || key === 'all' || seen.has(key)) continue;
        seen.add(key);
        list.push({ category: key, label: cat });
      }
      return list;
    }
    return DEFAULT_FILTERS;
  }, [section]);

  const matches = (faq) => category === 'all' || faq.category === category;
  const visibleCount = faqs.filter(matches).length;

  const selectCategory = (next) => {
    setCategory(next);
    if (openIndex !== null && next !== 'all' && faqs[openIndex]?.category !== next) setOpenIndex(null);
  };

  return (
    <section className="chardham-faq-section" id="faq">
      <div className="faq-bg-shape faq-shape-one"></div>
      <div className="faq-bg-shape faq-shape-two"></div>
      <div className="chardham-faq-container">
        {/* HEADING */}
        <div className="faq-heading">
          <span className="faq-small-title">{section?.eyebrow || 'CHARDHAM YATRA FAQ'}</span>
          <h2>
            {section?.heading ? (
              section.heading
            ) : (
              <>
                Frequently Asked Questions <span>About Char Dham Yatra</span>
              </>
            )}
          </h2>
          <p>
            {section?.intro ||
              'Planning your sacred Char Dham Yatra can raise many questions about travel, accommodation, helicopter services, darshan, registration, weather, medical facilities and the overall pilgrimage experience.'}
          </p>
        </div>
        {/* CATEGORY FILTERS */}
        <div className="faq-category-buttons">
          {filters.map((filter) => (
            <button
              key={filter.category}
              className={filter.category === category ? 'faq-filter active' : 'faq-filter'}
              data-category={filter.category}
              onClick={() => selectCategory(filter.category)}
            >
              {' '}{filter.label}{' '}
            </button>
          ))}
        </div>
        {/* FAQ LIST */}
        <div className="faq-list" id="faqList">
          {faqs.map((faq, index) => (
            <div
              key={`${faq.question}-${index}`}
              className={index === openIndex ? 'faq-item active' : 'faq-item'}
              data-category={faq.category}
              style={{ display: matches(faq) ? 'block' : 'none' }}
            >
              <button className="faq-question" onClick={() => setOpenIndex(index === openIndex ? null : index)}>
                {' '}<span className="faq-number">{String(index + 1).padStart(2, '0')}</span>{' '}
                <span className="faq-question-text">{faq.question}</span>{' '}
                <span className="faq-icon">+</span>{' '}
              </button>
              <div className="faq-answer">
                {faq.answer.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
          <div className={visibleCount === 0 ? 'faq-no-result show' : 'faq-no-result'} id="faqNoResult">
            <h3>No FAQ Found</h3>
            <p>{section?.emptyStateMessage || 'Please try another category.'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
