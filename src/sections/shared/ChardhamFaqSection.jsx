// @manual — hand-converted (behaviour of the original FAQ accordion + filter <script>)
import { useState } from 'react';
import { HOME_FAQS } from '../../data/homeFaqs.js';

const FILTERS = [
  { category: 'all', label: 'All Questions' },
  { category: 'general', label: 'General' },
  { category: 'travel', label: 'Travel' },
  { category: 'helicopter', label: 'Helicopter' },
  { category: 'stay', label: 'Stay & Food' },
  { category: 'registration', label: 'Registration' },
];

/* FAQ with category filter and a one-open-at-a-time accordion (first item open). */
export default function ChardhamFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  // null until a filter is clicked: before that the original set no inline styles
  const [category, setCategory] = useState(null);

  const matches = (faq) => category === null || category === 'all' || faq.category === category;
  const visibleCount = HOME_FAQS.filter(matches).length;

  const selectCategory = (next) => {
    setCategory(next);
    // an open answer that gets filtered out is closed
    if (openIndex !== null && next !== 'all' && HOME_FAQS[openIndex].category !== next) setOpenIndex(null);
  };

  return (
    <section className="chardham-faq-section" id="faq">
      {/* Background Shapes */}
      <div className="faq-bg-shape faq-shape-one"></div>
      <div className="faq-bg-shape faq-shape-two"></div>
      <div className="chardham-faq-container">
        {/* HEADING */}
        <div className="faq-heading">
          <span className="faq-small-title"> CHARDHAM YATRA FAQ </span>
          <h2>Frequently Asked Questions <span> About Char Dham Yatra </span></h2>
          <p>
            Planning your sacred Char Dham Yatra can raise many questions about travel, accommodation, helicopter services, darshan, registration, weather, medical facilities and the overall pilgrimage experience. We have answered the most commonly asked questions to help you plan your spiritual journey with confidence.
          </p>
        </div>
        {/* CATEGORY FILTERS */}
        <div className="faq-category-buttons">
          {FILTERS.map((filter) => (
            <button
              key={filter.category}
              className={filter.category === (category ?? 'all') ? 'faq-filter active' : 'faq-filter'}
              data-category={filter.category}
              onClick={() => selectCategory(filter.category)}
            >
              {' '}{filter.label}{' '}
            </button>
          ))}
        </div>
        {/* FAQ LIST */}
        <div className="faq-list" id="faqList">
          {HOME_FAQS.map((faq, index) => (
            <div
              key={faq.question}
              className={index === openIndex ? 'faq-item active' : 'faq-item'}
              data-category={faq.category}
              style={category === null ? undefined : { display: matches(faq) ? 'block' : 'none' }}
            >
              <button className="faq-question" onClick={() => setOpenIndex(index === openIndex ? null : index)}>
                {' '}<span className="faq-number"> {String(index + 1).padStart(2, '0')} </span>{' '}
                <span className="faq-question-text"> {faq.question} </span> <span className="faq-icon"> + </span>{' '}
              </button>
              <div className="faq-answer">
                {faq.answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          ))}
          {/* NO RESULT */}
          <div className={category !== null && visibleCount === 0 ? 'faq-no-result show' : 'faq-no-result'} id="faqNoResult">
            <h3>No FAQ Found</h3>
            <p>Please try another category.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
