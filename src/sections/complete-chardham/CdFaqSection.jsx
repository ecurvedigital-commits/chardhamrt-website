// @manual — hand-converted (the original kept only one FAQ answer open at a time)
import { useState } from 'react';

const FAQS = [
  {
    question: 'How can I enquire about a Char Dham package?',
    answer: 'Click any Enquire or Plan Yatra button, fill in your details and submit the form. Connect the form to your email, CRM or WhatsApp to receive enquiries.',
  },
  {
    question: 'Can I customise the itinerary?',
    answer: 'Yes. Select the customised itinerary option in the booking popup and mention your requirements.',
  },
  {
    question: 'Are helicopter services guaranteed?',
    answer: 'No. Helicopter services depend on official booking rules, weather, operational conditions and availability.',
  },
  {
    question: 'What details should I provide?',
    answer: 'Provide your name, phone number, travel date, package preference and number of travellers.',
  },
];

export default function CdFaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="cd-section cd-faq-section">
      <div className="cd-container">
        <div className="cd-section-heading">
          <span className="cd-eyebrow">HELPFUL INFORMATION</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="cd-faq-list">
          {FAQS.map((faq, index) => (
            <details
              key={faq.question}
              className="cd-faq-item"
              open={openIndex === index}
              onToggle={(e) => {
                const isOpen = e.currentTarget.open;
                setOpenIndex((current) => (isOpen ? index : current === index ? null : current));
              }}
            >
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
